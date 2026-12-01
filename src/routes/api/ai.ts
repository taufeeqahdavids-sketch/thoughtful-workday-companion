import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { SYSTEM_PROMPTS, buildUserPrompt } from "@/lib/prompts.server";

const Body = z.object({
  tool: z.enum(["email", "meeting", "tasks", "research", "chat"]),
  fields: z.record(z.string(), z.string().max(20000)).optional(),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(20000) }))
    .max(60)
    .optional(),
});

export const Route = createFileRoute("/api/ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return new Response("Invalid request", { status: 400 });
        const { tool, fields, messages } = parsed.data;
        const input =
          tool === "chat"
            ? (messages ?? []).map((m) => ({ role: m.role, content: m.content }))
            : [{ role: "user" as const, content: buildUserPrompt(tool, fields ?? {}) }];
        if (input.length === 0) return new Response("Nothing to send", { status: 400 });

        let stream;
        try {
          stream = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions: SYSTEM_PROMPTS[tool],
            input,
          });
        } catch (e) {
          console.error("AI request failed", e);
          const status = e instanceof GatewayError && e.httpStatus ? e.httpStatus : 500;
          const msg =
            status === 429
              ? "Too many requests right now. Please wait a moment and try again."
              : status === 402
                ? "AI credits have run out. Please add credits to continue."
                : "The AI service is unavailable. Please try again.";
          return new Response(msg, { status });
        }

        const encoder = new TextEncoder();
        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              for await (const ev of stream) {
                if (ev.type === "response.output_text.delta") controller.enqueue(encoder.encode(ev.delta));
              }
            } catch (e) {
              console.error("AI stream failed", e);
              controller.enqueue(encoder.encode("\n\n_[The response was interrupted. Please try again.]_"));
            }
            controller.close();
          },
        });
        return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
      },
    },
  },
});
