import { Suspense } from "react";

import { FinanceDashboardShell } from "@/components/dashboard/finora-shell";
import { Card, CardContent } from "@/components/ui/card";

function DashboardShellFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-xl rounded-[2rem] border-border/60 bg-card/85">
        <CardContent className="p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/70">
            Mikuu finance
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Loading dashboard context and demo auth state.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense fallback={<DashboardShellFallback />}>
      <FinanceDashboardShell>{children}</FinanceDashboardShell>
    </Suspense>
  );
}
