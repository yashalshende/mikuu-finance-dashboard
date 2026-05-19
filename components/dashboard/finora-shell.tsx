"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  createContext,
  ReactNode,
  useContext,
  useMemo,
} from "react";
import {
  BellRing,
  CreditCard,
  Gauge,
  Goal,
  HandCoins,
  HousePlus,
  LayoutDashboard,
  ListChecks,
  Menu,
  Settings,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  financeUsers,
  formatCurrency,
  totalAvailableCash,
} from "@/features/finance/data/demo-data";
import { DemoUser, FinanceRole } from "@/features/finance/types";
import { cn } from "@/lib/utils";

type SessionContextValue = {
  role: FinanceRole;
  user: DemoUser;
};

const FinanceSessionContext = createContext<SessionContextValue | null>(null);

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: FinanceRole[];
};

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["owner", "member"] },
  { href: "/dashboard/transactions", label: "Transactions", icon: HandCoins, roles: ["owner", "member"] },
  { href: "/dashboard/budgets", label: "Budgets", icon: Gauge, roles: ["owner", "member"] },
  { href: "/dashboard/goals", label: "Goals", icon: Goal, roles: ["owner", "member"] },
  { href: "/dashboard/accounts", label: "Accounts", icon: CreditCard, roles: ["owner"] },
  { href: "/dashboard/insights", label: "Insights", icon: BellRing, roles: ["owner", "member"] },
  { href: "/dashboard/household", label: "Household", icon: Users, roles: ["owner", "member"] },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, roles: ["owner"] },
  { href: "/dashboard/onboarding", label: "Onboarding", icon: ListChecks, roles: ["owner"] },
];

function roleFromParam(value: string | null): FinanceRole | null {
  return value === "owner" || value === "member" ? value : null;
}

function withRole(path: string, role: FinanceRole) {
  return `${path}?as=${role}`;
}

function Navigation({ role, pathname }: { role: FinanceRole; pathname: string }) {
  const visibleItems = navItems.filter((item) => item.roles.includes(role));

  return (
    <nav className="space-y-1.5">
      {visibleItems.map((item) => {
        const active =
          pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={withRole(item.href, role)}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-primary/8 hover:text-foreground",
            )}
          >
            <item.icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function AuthGate({ pathname }: { pathname: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="glass-card w-full max-w-2xl rounded-[2rem] p-8 text-center shadow-[0_30px_90px_rgba(38,56,46,0.12)]">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/75">
          Access required
        </p>
        <h1 className="mt-4 font-heading text-4xl tracking-tight">
          Choose a Mikuu Finance demo account to enter the dashboard.
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          The dashboard is protected by a demo auth gate when Supabase credentials are not
          configured. Pick an owner or household-member path to see role-specific navigation.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="rounded-full px-7">
            <Link href={`/sign-in?redirect=${encodeURIComponent(pathname)}`}>Continue as owner</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full border-primary/20 px-7"
          >
            <Link href={`/sign-in?redirect=${encodeURIComponent(pathname)}#member`}>
              Continue as household member
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function FinanceDashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const role = roleFromParam(searchParams.get("as"));

  const session = useMemo(() => {
    if (!role) {
      return null;
    }

    return {
      role,
      user: financeUsers[role],
    };
  }, [role]);

  if (!session) {
    return <AuthGate pathname={pathname} />;
  }

  return (
    <FinanceSessionContext.Provider value={session}>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,90,65,0.14),_transparent_30%)]">
        <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-4 lg:grid-cols-[300px_1fr] lg:px-6">
          <aside className="glass-card hidden rounded-[2rem] p-5 lg:flex lg:flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
                  Mikuu
                </p>
                <h2 className="mt-2 font-heading text-2xl">Finance dashboard</h2>
              </div>
              <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <HousePlus className="size-5" />
              </div>
            </div>
            <div className="mt-6 rounded-[1.75rem] bg-primary/8 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-primary/70">Signed in as</p>
              <p className="mt-2 font-semibold">{session.user.name}</p>
              <p className="text-sm text-muted-foreground">{session.user.email}</p>
              <Badge className="mt-4 rounded-full bg-primary/12 text-primary hover:bg-primary/12">
                {session.role === "owner" ? "Household owner" : "Household member"}
              </Badge>
            </div>
            <div className="mt-6">
              <Navigation role={session.role} pathname={pathname} />
            </div>
            <Separator className="my-6" />
            <div className="rounded-[1.75rem] border border-border/70 bg-background/70 p-4">
              <p className="text-sm font-medium">Spendable balance</p>
              <p className="mt-2 text-3xl font-semibold">{formatCurrency(totalAvailableCash())}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Across sandbox-linked checking, savings, and credit accounts.
              </p>
            </div>
          </aside>

          <div className="space-y-5 py-1">
            <header className="glass-card flex items-center justify-between rounded-[2rem] px-4 py-3 lg:px-6">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-primary/70">Mikuu finance</p>
                <p className="text-sm text-muted-foreground">
                  Household planning, alerts, and linked-account visibility
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="rounded-full border-primary/20">
                  Demo auth active
                </Badge>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button size="icon" variant="outline" className="rounded-full lg:hidden">
                      <Menu className="size-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-[320px]">
                    <div className="space-y-6 pt-6">
                      <div>
                        <h3 className="font-heading text-2xl">Mikuu Finance</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {session.user.name} · {session.role}
                        </p>
                      </div>
                      <Navigation role={session.role} pathname={pathname} />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </header>
            {children}
          </div>
        </div>
      </div>
    </FinanceSessionContext.Provider>
  );
}

export function useFinanceDemoSession() {
  const value = useContext(FinanceSessionContext);

  if (!value) {
    throw new Error("useFinanceDemoSession must be used inside FinanceDashboardShell.");
  }

  return value;
}
