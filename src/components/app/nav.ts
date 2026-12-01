import { LayoutDashboard, Mail, NotebookPen, ListChecks, Search, MessagesSquare } from "lucide-react";
export const NAV = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard, desc: "Overview of your assistant" },
  { title: "Email Generator", url: "/email", icon: Mail, desc: "Draft polished emails in seconds" },
  { title: "Meeting Summarizer", url: "/meetings", icon: NotebookPen, desc: "Turn notes into decisions and actions" },
  { title: "Task Planner", url: "/tasks", icon: ListChecks, desc: "Prioritise and schedule your day" },
  { title: "Research Assistant", url: "/research", icon: Search, desc: "Structured briefs on any topic" },
  { title: "AI Chat", url: "/chat", icon: MessagesSquare, desc: "Ask anything about your work" },
] as const;
