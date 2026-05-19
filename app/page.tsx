import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  BellRing,
  ChartNoAxesCombined,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pillars = [
  {
    title: "Household-aware budgeting",
    description:
      "Separate private and shared money flows without losing the monthly picture.",
    icon: Users,
  },
  {
    title: "Plaid-ready account sync",
    description:
      "Run in demo mode today, then switch to sandbox or live credentials without changing the app surface.",
    icon: Banknote,
  },
  {
    title: "Signals, not spreadsheet chaos",
    description:
      "Track threshold alerts, recurring bills, and cashflow trends in one operational view.",
    icon: BellRing,
  },
  {
    title: "Supabase-first foundation",
    description:
      "Auth, relational data, storage, and row-level access rules are already mapped into the project structure.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <main className="relative flex-1 overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(20,90,65,0.18),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(242,188,92,0.22),_transparent_32%),linear-gradient(180deg,_#f9f6ef_0%,_#f4efe1_48%,_#efe8d5_100%)]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary/80">
              Mikuu Finance Dashboard
            </p>
            <h1 className="font-heading text-2xl text-foreground sm:text-3xl">
              A polished finance workspace for households that share goals, not spreadsheets.
            </h1>
          </div>
          <Badge className="rounded-full bg-primary/10 px-4 py-1.5 text-primary hover:bg-primary/10">
            Near-SaaS demo
          </Badge>
        </header>

        <section className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-8">
            <div className="space-y-5">
              <Badge className="rounded-full bg-card/70 px-4 py-1.5 text-muted-foreground shadow-sm backdrop-blur">
                Shared budgets, goals, recurring payments, and linked accounts
              </Badge>
              <h2 className="max-w-3xl font-heading text-5xl leading-[0.95] tracking-tight text-foreground sm:text-6xl">
                Turn household money ops into a calm weekly ritual.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                Mikuu blends demo auth, Supabase-ready plumbing, rich dashboards, and
                Plaid fallback flows so you can present a portfolio-grade finance product
                without waiting on live banking credentials.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link href="/sign-in">
                  Launch demo accounts
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-primary/20 bg-card/40 px-7 backdrop-blur"
              >
                <Link href="/dashboard?as=owner">Go straight to owner dashboard</Link>
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {pillars.map((pillar) => (
                <Card
                  key={pillar.title}
                  className="border-border/50 bg-card/70 shadow-[0_24px_60px_rgba(54,44,27,0.08)] backdrop-blur"
                >
                  <CardHeader className="space-y-3">
                    <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <pillar.icon className="size-5" />
                    </div>
                    <CardTitle className="text-lg">{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-6 text-muted-foreground">
                    {pillar.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden border-border/60 bg-[#16362b] text-white shadow-[0_40px_90px_rgba(14,42,32,0.32)]">
            <CardContent className="space-y-8 p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-emerald-100/70">
                    Weekly snapshot
                  </p>
                  <h3 className="mt-2 text-3xl font-semibold">$12,480 cash runway</h3>
                </div>
                <div className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-emerald-50">
                  Sandbox ready
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/7 p-5">
                  <p className="text-sm text-emerald-50/70">Shared budget health</p>
                  <p className="mt-3 text-4xl font-semibold">82%</p>
                  <p className="mt-2 text-sm text-emerald-50/70">
                    Groceries and utilities are on track before payday.
                  </p>
                </div>
                <div className="rounded-3xl bg-white/7 p-5">
                  <p className="text-sm text-emerald-50/70">Goal contribution pace</p>
                  <p className="mt-3 text-4xl font-semibold">$1.9k</p>
                  <p className="mt-2 text-sm text-emerald-50/70">
                    Auto-saved this month across travel and emergency funds.
                  </p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-[#0e281f] p-6">
                <div className="flex items-center gap-3 text-emerald-50">
                  <ChartNoAxesCombined className="size-5" />
                  <p className="font-medium">What’s inside the build</p>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-emerald-50/75">
                  <li>Owner and household-member demo auth paths</li>
                  <li>Transactions CRUD, CSV import, and recurring payment views</li>
                  <li>Analytics screens, linked account statuses, and alerting surfaces</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
