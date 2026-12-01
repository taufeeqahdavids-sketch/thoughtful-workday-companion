import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, ShieldCheck, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { NAV } from "@/components/app/nav";
import { Disclaimer } from "@/components/app/Disclaimer";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "AI Workplace Productivity Assistant" },
    { name: "description", content: "Automate emails, meeting notes, planning and research with AI." },
    { property: "og:title", content: "AI Workplace Productivity Assistant" },
    { property: "og:description", content: "Automate emails, meeting notes, planning and research with AI." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Dashboard,
});

const STATS = [
  { icon: Zap, label: "AI tools", value: "5" },
  { icon: Clock, label: "Avg. time saved per task", value: "~15 min" },
  { icon: ShieldCheck, label: "Human review", value: "Always" },
];

function Dashboard() {
  const tools = NAV.slice(1);
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 p-4 md:p-8">
      <section className="relative overflow-hidden rounded-2xl bg-hero p-6 text-primary-foreground md:p-10">
        <p className="text-sm font-medium opacity-80">Welcome back 👋</p>
        <h1 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight md:text-4xl">
          Your AI Workplace Productivity Assistant
        </h1>
        <p className="mt-3 max-w-xl opacity-85">Draft emails, summarise meetings, plan your day and research faster — then review and refine every result.</p>
        <Link to="/chat" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-background px-4 py-2 text-sm font-semibold text-foreground transition hover:opacity-90">
          Start a conversation <ArrowRight className="size-4" />
        </Link>
      </section>
      <section className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <Card key={s.label}><CardContent className="flex items-center gap-4 p-5">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground"><s.icon className="size-5" /></div>
            <div className="min-w-0"><p className="font-display text-xl font-bold">{s.value}</p><p className="truncate text-xs text-muted-foreground">{s.label}</p></div>
          </CardContent></Card>
        ))}
      </section>
      <section>
        <h2 className="mb-4 font-display text-lg font-semibold">Tools</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.url} to={t.url} className="group">
              <Card className="h-full transition group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md">
                <CardContent className="space-y-3 p-5">
                  <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><t.icon className="size-5" /></div>
                  <div><p className="font-semibold">{t.title}</p><p className="text-sm text-muted-foreground">{t.desc}</p></div>
                  <p className="flex items-center gap-1 text-sm font-medium text-primary">Open <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" /></p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      <Disclaimer />
    </div>
  );
}
