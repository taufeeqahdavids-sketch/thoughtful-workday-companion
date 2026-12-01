import { useState, type ComponentType } from "react";
import ReactMarkdown from "react-markdown";
import { Copy, Eye, Loader2, PencilLine, RotateCcw, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAIGenerate } from "@/lib/use-ai-stream";
import { Disclaimer } from "./Disclaimer";

export type Field =
  | { name: string; label: string; type: "text"; placeholder?: string; required?: boolean }
  | { name: string; label: string; type: "textarea"; placeholder?: string; required?: boolean; rows?: number }
  | { name: string; label: string; type: "select"; options: string[] };

export function ToolPage(props: {
  tool: string;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  fields: Field[];
  cta: string;
}) {
  const { tool, title, description, icon: Icon, fields, cta } = props;
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.type === "select" ? (f.options[0] ?? "") : ""])),
  );
  const [editing, setEditing] = useState(false);
  const { output, setOutput, loading, error, generate } = useAIGenerate(tool);

  const missing = fields.some((f) => f.type !== "select" && f.required && !(values[f.name] ?? "").trim());
  const run = () => {
    setEditing(false);
    const labelled = Object.fromEntries(fields.map((f) => [f.label, values[f.name] ?? ""]));
    void generate(labelled);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-8">
      <header className="flex items-start gap-4">
        <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-6" />
        </div>
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </header>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Input</CardTitle>
            <CardDescription>Fill in the details. The assistant uses a structured prompt.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (!missing) run(); }}>
              {fields.map((f) => (
                <div key={f.name} className="space-y-1.5">
                  <Label htmlFor={f.name}>{f.label}</Label>
                  {f.type === "text" && (
                    <Input id={f.name} placeholder={f.placeholder} value={values[f.name]} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))} />
                  )}
                  {f.type === "textarea" && (
                    <Textarea id={f.name} rows={f.rows ?? 5} placeholder={f.placeholder} value={values[f.name]} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))} />
                  )}
                  {f.type === "select" && (
                    <Select value={values[f.name] ?? ""} onValueChange={(val) => setValues((v) => ({ ...v, [f.name]: val }))}>
                      <SelectTrigger id={f.name}><SelectValue /></SelectTrigger>
                      <SelectContent>{f.options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                    </Select>
                  )}
                </div>
              ))}
              <Button type="submit" className="w-full" disabled={loading || missing}>
                {loading ? <Loader2 className="size-4 animate-spin" /> : <Wand2 className="size-4" />}
                {loading ? "Generating…" : cta}
              </Button>
            </form>
          </CardContent>
        </Card>
        <div className="space-y-4">
          <Card className="min-h-[420px]">
            <CardHeader className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 space-y-0">
              <div className="min-w-0">
                <CardTitle className="text-base">AI Output</CardTitle>
                <CardDescription>{editing ? "Editing — changes are kept" : "Review, edit and copy"}</CardDescription>
              </div>
              <div className="flex shrink-0 gap-1">
                <Button size="sm" variant="ghost" disabled={!output || loading} onClick={() => setEditing((e) => !e)}>
                  {editing ? <Eye className="size-4" /> : <PencilLine className="size-4" />}
                  <span className="hidden sm:inline">{editing ? "Preview" : "Edit"}</span>
                </Button>
                <Button size="sm" variant="ghost" disabled={!output || loading} onClick={run} aria-label="Regenerate">
                  <RotateCcw className="size-4" />
                </Button>
                <Button size="sm" variant="ghost" disabled={!output} aria-label="Copy" onClick={() => { void navigator.clipboard.writeText(output); toast.success("Copied to clipboard"); }}>
                  <Copy className="size-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {error && <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
              {!output && !loading && !error && (
                <div className="grid h-72 place-items-center rounded-lg border border-dashed text-center text-sm text-muted-foreground">
                  Your result will appear here.
                </div>
              )}
              {loading && !output && <p className="text-sm text-muted-foreground animate-pulse">Thinking…</p>}
              {output && editing && (
                <Textarea aria-label="Edit output" className="min-h-[360px] font-mono text-sm" value={output} onChange={(e) => setOutput(e.target.value)} />
              )}
              {output && !editing && (
                <div className="prose prose-sm max-w-none text-foreground"><ReactMarkdown>{output}</ReactMarkdown></div>
              )}
            </CardContent>
          </Card>
          <Disclaimer />
        </div>
      </div>
    </div>
  );
}
