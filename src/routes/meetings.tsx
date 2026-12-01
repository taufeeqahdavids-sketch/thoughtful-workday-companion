import { createFileRoute } from "@tanstack/react-router";
import { NotebookPen } from "lucide-react";
import { ToolPage } from "@/components/app/ToolPage";

export const Route = createFileRoute("/meetings")({
  head: () => ({ meta: [
    { title: "Meeting Notes Summarizer — Workplace AI" },
    { name: "description", content: "Turn raw meeting notes into summaries, decisions and action items." },
    { property: "og:title", content: "Meeting Notes Summarizer — Workplace AI" },
    { property: "og:description", content: "Turn raw meeting notes into summaries, decisions and action items." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => (
    <ToolPage tool="meeting" title="Meeting Notes Summarizer" description="Paste notes or a transcript to get decisions and action items." icon={NotebookPen} cta="Summarize meeting"
      fields={[
        { name: "title", label: "Meeting title", type: "text", placeholder: "e.g. Weekly product sync" },
        { name: "notes", label: "Notes or transcript", type: "textarea", rows: 12, required: true, placeholder: "Paste your raw notes here…" },
        { name: "focus", label: "Focus", type: "select", options: ["Balanced", "Action items", "Decisions", "Executive brief"] },
      ]} />
  ),
});
