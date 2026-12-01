import { createFileRoute } from "@tanstack/react-router";
import { ListChecks } from "lucide-react";
import { ToolPage } from "@/components/app/ToolPage";

export const Route = createFileRoute("/tasks")({
  head: () => ({ meta: [
    { title: "AI Task Planner — Workplace AI" },
    { name: "description", content: "Prioritise your to-do list and build a realistic schedule with AI." },
    { property: "og:title", content: "AI Task Planner — Workplace AI" },
    { property: "og:description", content: "Prioritise your to-do list and build a realistic schedule with AI." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => (
    <ToolPage tool="tasks" title="AI Task Planner" description="List your tasks and get a prioritised, time-blocked plan." icon={ListChecks} cta="Build my plan"
      fields={[
        { name: "tasks", label: "Your tasks (one per line, deadlines optional)", type: "textarea", rows: 8, required: true, placeholder: "Finish client report — Friday\nReview pull requests\nPrepare sprint demo…" },
        { name: "hours", label: "Available time", type: "select", options: ["2 hours", "4 hours", "Full day (8h)", "This week"] },
        { name: "goal", label: "Main goal or constraints", type: "text", placeholder: "e.g. Meetings 10–11am, deep work in afternoon" },
      ]} />
  ),
});
