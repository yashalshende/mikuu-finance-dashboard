import Link from "next/link";
import { ArrowRight, ShieldCheck, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { financeUsers } from "@/features/finance/data/demo-data";

type SignInPageProps = {
  searchParams: Promise<{
    redirect?: string;
  }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const resolvedSearchParams = await searchParams;
  const redirect = resolvedSearchParams.redirect || "/dashboard";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(20,90,65,0.16),_transparent_30%),linear-gradient(180deg,_#f7f4ea_0%,_#f0ead8_100%)] px-6 py-12">
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <div className="text-center">
          <Badge className="rounded-full bg-primary/10 px-4 py-1.5 text-primary hover:bg-primary/10">
            Demo auth entry
          </Badge>
          <h1 className="mt-5 font-heading text-5xl tracking-tight">Choose your Mikuu Finance role</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Supabase auth is optional during setup, so this route provides seeded demo accounts that still preserve role-based navigation and gated dashboard access.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border/60 bg-card/78 shadow-[0_24px_70px_rgba(44,59,48,0.12)]">
            <CardHeader>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <ShieldCheck className="size-5" />
              </div>
              <CardTitle className="mt-4">Owner account</CardTitle>
              <CardDescription>
                Manage linked accounts, settings, onboarding, exports, and household membership.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-[1.5rem] border border-border/60 bg-background/70 p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">{financeUsers.owner.name}</p>
                <p>{financeUsers.owner.email}</p>
              </div>
              <Button asChild size="lg" className="w-full rounded-full">
                <Link href={`${redirect}?as=owner`}>
                  Continue as owner
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card
            id="member"
            className="border-border/60 bg-card/78 shadow-[0_24px_70px_rgba(44,59,48,0.12)]"
          >
            <CardHeader>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Users className="size-5" />
              </div>
              <CardTitle className="mt-4">Household member</CardTitle>
              <CardDescription>
                Review shared budgets, log expenses, and collaborate on savings goals.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-[1.5rem] border border-border/60 bg-background/70 p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">{financeUsers.member.name}</p>
                <p>{financeUsers.member.email}</p>
              </div>
              <Button asChild size="lg" variant="outline" className="w-full rounded-full">
                <Link href={`${redirect}?as=member`}>
                  Continue as member
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
