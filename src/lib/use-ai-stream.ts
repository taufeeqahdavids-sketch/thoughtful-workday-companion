import { useCallback, useState } from "react";

export type ChatMsg = { role: "user" | "assistant"; content: string };
type Payload = { tool: string; fields?: Record<string, string>; messages?: ChatMsg[] };

export async function streamAI(payload: Payload, onChunk: (full: string) => void): Promise<string> {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok || !res.body) throw new Error((await res.text().catch(() => "")) || "Request failed");
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    full += dec.decode(value, { stream: true });
    onChunk(full);
  }
  return full;
}

export function useAIGenerate(tool: string) {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const generate = useCallback(
    async (fields: Record<string, string>) => {
      setLoading(true);
      setError(null);
      setOutput("");
      try {
        await streamAI({ tool, fields }, setOutput);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [tool],
  );
  return { output, setOutput, loading, error, generate };
}
