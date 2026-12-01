import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowUp, Bot, Loader2, PencilLine, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Disclaimer } from "@/components/app/Disclaimer";
import { streamAI, type ChatMsg } from "@/lib/use-ai-stream";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [
    { title: "AI Chat — Workplace AI" },
    { name: "description", content: "Chat with your AI workplace assistant." },
    { property: "og:title", content: "AI Chat — Workplace AI" },
    { property: "og:description", content: "Chat with your AI workplace assistant." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: ChatPage,
});

const STARTERS = ["Help me write a polite follow-up to a client", "How do I run a better 1:1 meeting?", "Give me a template for a weekly status update"];

function ChatPage() {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || loading) return;
    const history: ChatMsg[] = [...messages, { role: "user", content: t }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);
    try {
      await streamAI({ tool: "chat", messages: history }, (full) =>
        setMessages([...history, { role: "assistant", content: full }]));
    } catch (e) {
      setMessages([...history, { role: "assistant", content: `_${e instanceof Error ? e.message : "Something went wrong"}_` }]);
    } finally { setLoading(false); }
  };

  return (
    <div className="mx-auto flex h-[calc(100svh-3.5rem)] w-full max-w-3xl flex-col p-4 md:p-6">
      <div className="flex-1 space-y-6 overflow-y-auto pb-4">
        {messages.length === 0 && (
          <div className="grid h-full place-items-center text-center">
            <div className="space-y-4">
              <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground"><Bot className="size-7" /></div>
              <h1 className="font-display text-2xl font-bold">How can I help with work today?</h1>
              <div className="flex flex-wrap justify-center gap-2">
                {STARTERS.map((s) => <Button key={s} variant="outline" size="sm" onClick={() => void send(s)}>{s}</Button>)}
              </div>
            </div>
          </div>
        )}
        {messages.map((m, i) => m.role === "user" ? (
          <div key={i} className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground whitespace-pre-wrap">{m.content}</div>
          </div>
        ) : (
          <div key={i} className="group flex gap-3">
            <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Bot className="size-4" /></div>
            <div className="min-w-0 flex-1">
              {editIdx === i ? (
                <Textarea aria-label="Edit response" className="min-h-40 text-sm" value={m.content} autoFocus onBlur={() => setEditIdx(null)}
                  onChange={(e) => setMessages((ms) => ms.map((x, j) => j === i ? { ...x, content: e.target.value } : x))} />
              ) : m.content ? (
                <div className="prose prose-sm max-w-none text-foreground"><ReactMarkdown>{m.content}</ReactMarkdown></div>
              ) : <Loader2 className="size-4 animate-spin text-muted-foreground" />}
              {m.content && !loading && editIdx !== i && (
                <Button variant="ghost" size="sm" className="mt-1 h-7 px-2 text-xs text-muted-foreground" onClick={() => setEditIdx(i)}>
                  <PencilLine className="size-3" /> Edit
                </Button>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="space-y-3">
        <form className="rounded-2xl border bg-card p-2 shadow-sm focus-within:ring-2 focus-within:ring-ring/40"
          onSubmit={(e) => { e.preventDefault(); void send(input); }}>
          <Textarea aria-label="Message" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Message your assistant…" rows={2}
            className="resize-none border-0 shadow-none focus-visible:ring-0"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); } }} />
          <div className="flex items-center justify-between px-1">
            <Button type="button" variant="ghost" size="sm" disabled={!messages.length || loading} onClick={() => setMessages([])}>
              <Trash2 className="size-4" /> Clear
            </Button>
            <Button type="submit" size="icon" className="size-9 rounded-full" disabled={!input.trim() || loading} aria-label="Send">
              {loading ? <Loader2 className="size-4 animate-spin" /> : <ArrowUp className="size-4" />}
            </Button>
          </div>
        </form>
        <Disclaimer />
      </div>
    </div>
  );
}
