import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { ToolPage } from "@/components/app/ToolPage";

export const Route = createFileRoute("/research")({
  head: () => ({ meta: [
    { title: "AI Research Assistant — Workplace AI" },
    { name: "description", content: "Get structured research briefs on any business topic." },
    { property: "og:title", content: "AI Research Assistant — Workplace AI" },
    { property: "og:description", content: "Get structured research briefs on any business topic." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => (
    <ToolPage tool="research" title="AI Research Assistant" description="Ask a question and receive a structured, skimmable brief." icon={Search} cta="Research topic"
      fields={[
        { name: "topic", label: "Topic or question", type: "textarea", rows: 4, required: true, placeholder: "e.g. Pros and cons of a 4-day work week for software teams" },
        { name: "depth", label: "Depth", type: "select", options: ["Quick overview", "Standard brief", "In-depth analysis"] },
        { name: "audience", label: "Audience", type: "text", placeholder: "e.g. Leadership team" },
      ]} />
  ),
});
