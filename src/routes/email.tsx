import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { ToolPage } from "@/components/app/ToolPage";

export const Route = createFileRoute("/email")({
  head: () => ({ meta: [
    { title: "Smart Email Generator — Workplace AI" },
    { name: "description", content: "Draft professional emails with AI in seconds." },
    { property: "og:title", content: "Smart Email Generator — Workplace AI" },
    { property: "og:description", content: "Draft professional emails with AI in seconds." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => (
    <ToolPage tool="email" title="Smart Email Generator" description="Describe what you need and get a ready-to-edit email." icon={Mail} cta="Generate email"
      fields={[
        { name: "recipient", label: "Recipient", type: "text", placeholder: "e.g. Sarah, Head of Finance" },
        { name: "purpose", label: "Purpose & key points", type: "textarea", required: true, placeholder: "e.g. Request approval for Q3 budget increase of 10% for the design team…" },
        { name: "tone", label: "Tone", type: "select", options: ["Professional", "Friendly", "Formal", "Persuasive", "Apologetic", "Concise"] },
        { name: "length", label: "Length", type: "select", options: ["Short", "Medium", "Detailed"] },
      ]} />
  ),
});
