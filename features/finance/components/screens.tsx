"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  BellRing,
  FileUp,
  Goal,
  Plus,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { useFinanceDemoSession } from "@/components/dashboard/finora-shell";
import { PageHeader } from "@/components/dashboard/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  categoryInsights,
  financeAlerts,
  financeBudgets,
  financeTransactions,
  formatCurrency,
  formatShortDate,
  householdMembers,
  linkedAccounts,
  monthlyCashflow,
  onboardingChecklist,
  plaidConnection,
  recurringPayments,
  savingsGoals,
  totalAvailableCash,
} from "@/features/finance/data/demo-data";
import { FinanceBudget, FinanceTransaction, SavingsGoal } from "@/features/finance/types";

function StatCard({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <Card className="border-border/60 bg-card/75">
      <CardHeader className="pb-3">
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-3xl">{value}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm leading-6 text-muted-foreground">{note}</CardContent>
    </Card>
  );
}

export function OverviewScreen() {
  const { user, role } = useFinanceDemoSession();

  const monthlySpend = financeTransactions
    .filter((transaction) => transaction.direction === "out")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const monthlyIncome = financeTransactions
    .filter((transaction) => transaction.direction === "in")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${user.name.split(" ")[0]}`}
        description="This overview blends cash position, goal progress, shared budget health, and the most actionable household alerts."
        aside={
          <Badge className="rounded-full bg-primary/10 px-4 py-1.5 text-primary hover:bg-primary/10">
            {role === "owner" ? "Owner controls enabled" : "Shared view enabled"}
          </Badge>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Spendable cash"
          value={formatCurrency(totalAvailableCash())}
          note="Balance across checking, savings, and sandbox-linked credit."
        />
        <StatCard
          label="This month income"
          value={formatCurrency(monthlyIncome)}
          note="Main salary inflow and reimbursements already cleared."
        />
        <StatCard
          label="This month spend"
          value={formatCurrency(monthlySpend)}
          note="Includes shared and private activity from active household accounts."
        />
        <StatCard
          label="Goals funded"
          value={`${Math.round(
            (savingsGoals.reduce((sum, goal) => sum + goal.current, 0) /
              savingsGoals.reduce((sum, goal) => sum + goal.target, 0)) *
              100,
          )}%`}
          note="Emergency, travel, and personal setup goals are all progressing."
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Cashflow trend</CardTitle>
            <CardDescription>Income, spend, and savings momentum over the last five months.</CardDescription>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyCashflow}>
                <defs>
                  <linearGradient id="cashflowIncome" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.42} />
                    <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="cashflowSpend" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-chart-4)" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="var(--color-chart-4)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="4 4" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="income"
                  stroke="var(--color-chart-1)"
                  fill="url(#cashflowIncome)"
                  strokeWidth={2.5}
                />
                <Area
                  type="monotone"
                  dataKey="spend"
                  stroke="var(--color-chart-4)"
                  fill="url(#cashflowSpend)"
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Signal feed</CardTitle>
            <CardDescription>The handful of things worth acting on this week.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {financeAlerts.map((alert) => (
              <Alert key={alert.id} className="border-border/70 bg-background/75">
                <BellRing className="size-4" />
                <AlertTitle className="flex items-center gap-2">
                  {alert.title}
                  <Badge variant="outline" className="rounded-full">
                    {alert.severity}
                  </Badge>
                </AlertTitle>
                <AlertDescription className="mt-2 text-sm leading-6">
                  {alert.body}
                </AlertDescription>
              </Alert>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Priority goals</CardTitle>
            <CardDescription>Shared and private goals with clear funding pace.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {savingsGoals.map((goal) => {
              const progress = Math.round((goal.current / goal.target) * 100);

              return (
                <div key={goal.id} className="rounded-[1.6rem] border border-border/60 bg-background/70 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium">{goal.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {goal.owner} · due {formatShortDate(goal.dueDate)}
                      </p>
                    </div>
                    <Badge variant="outline" className="rounded-full">
                      {progress}%
                    </Badge>
                  </div>
                  <Progress value={progress} className="mt-4 h-2.5" />
                  <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
                    <span>{formatCurrency(goal.current)} saved</span>
                    <span>{formatCurrency(goal.monthlyContribution)}/month</span>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Recent household activity</CardTitle>
            <CardDescription>Quick-read transaction stream with shared/private visibility.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {financeTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-[1.4rem] border border-border/60 bg-background/70 px-4 py-3"
              >
                <div>
                  <p className="font-medium">{transaction.merchant}</p>
                  <p className="text-sm text-muted-foreground">
                    {transaction.category} · {formatShortDate(transaction.date)}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={
                      transaction.direction === "in" ? "font-semibold text-primary" : "font-semibold"
                    }
                  >
                    {transaction.direction === "in" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {transaction.shared ? "shared" : "private"} · {transaction.status}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function TransactionsScreen() {
  const [transactions, setTransactions] = useState(financeTransactions);
  const [csvBuffer, setCsvBuffer] = useState(
    "date,merchant,category,amount,direction\n2026-05-19,Starbucks,Coffee,9,out",
  );
  const [form, setForm] = useState({
    merchant: "",
    category: "",
    amount: "",
    direction: "out",
  });

  function addTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.merchant || !form.category || !form.amount) {
      toast.error("Complete the transaction form first.");
      return;
    }

    const nextTransaction: FinanceTransaction = {
      id: `txn-${transactions.length + 1}`,
      date: new Date().toISOString().slice(0, 10),
      merchant: form.merchant,
      category: form.category,
      amount: Number(form.amount),
      direction: form.direction as FinanceTransaction["direction"],
      accountId: "acc-1",
      status: "pending",
      shared: true,
    };

    setTransactions((current) => [nextTransaction, ...current]);
    setForm({ merchant: "", category: "", amount: "", direction: "out" });
    toast.success("Transaction queued in the demo ledger.");
  }

  function importCsvRows() {
    const rows = csvBuffer
      .trim()
      .split("\n")
      .slice(1)
      .map((line, index) => {
        const [date, merchant, category, amount, direction] = line.split(",");
        return {
          id: `csv-${Date.now()}-${index}`,
          date,
          merchant,
          category,
          amount: Number(amount),
          direction: direction as FinanceTransaction["direction"],
          accountId: "acc-1",
          status: "pending" as const,
          shared: true,
        };
      })
      .filter((row) => row.merchant && !Number.isNaN(row.amount));

    if (!rows.length) {
      toast.error("No valid CSV rows found.");
      return;
    }

    setTransactions((current) => [...rows, ...current]);
    toast.success(`${rows.length} CSV row${rows.length > 1 ? "s" : ""} imported.`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="Capture manual activity, review synced rows, and test the CSV import workflow used before Plaid goes live."
        aside={
          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-full">
                <Plus className="size-4" />
                Add transaction
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Log a household transaction</DialogTitle>
                <DialogDescription>
                  This writes into the in-memory demo store so the CRUD flow can be reviewed quickly.
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4" onSubmit={addTransaction}>
                <div className="space-y-2">
                  <Label htmlFor="merchant">Merchant</Label>
                  <Input
                    id="merchant"
                    value={form.merchant}
                    onChange={(event) => setForm((current) => ({ ...current, merchant: event.target.value }))}
                    placeholder="BigBasket"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={form.category}
                      onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                      placeholder="Groceries"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={form.amount}
                      onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))}
                      placeholder="42"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="direction">Direction</Label>
                  <Input
                    id="direction"
                    value={form.direction}
                    onChange={(event) => setForm((current) => ({ ...current, direction: event.target.value }))}
                    placeholder="out"
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" className="rounded-full">
                    Save transaction
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Ledger activity</CardTitle>
            <CardDescription>Manually added rows and imported CSV records appear here.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Merchant</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>{formatShortDate(transaction.date)}</TableCell>
                    <TableCell>{transaction.merchant}</TableCell>
                    <TableCell>{transaction.category}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="rounded-full">
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {transaction.direction === "in" ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>CSV import sandbox</CardTitle>
            <CardDescription>Paste a header row and any number of demo transactions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea value={csvBuffer} onChange={(event) => setCsvBuffer(event.target.value)} rows={10} />
            <Button onClick={importCsvRows} className="rounded-full">
              <FileUp className="size-4" />
              Import rows
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function BudgetsScreen() {
  const [budgets, setBudgets] = useState(financeBudgets);
  const [draft, setDraft] = useState({ name: "", category: "", limit: "" });

  function addBudget(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!draft.name || !draft.category || !draft.limit) {
      toast.error("Name, category, and limit are required.");
      return;
    }

    const nextBudget: FinanceBudget = {
      id: `budget-${budgets.length + 1}`,
      name: draft.name,
      category: draft.category,
      cadence: "monthly",
      owner: "shared",
      limit: Number(draft.limit),
      spent: 0,
      alertThreshold: 80,
    };

    setBudgets((current) => [...current, nextBudget]);
    setDraft({ name: "", category: "", limit: "" });
    toast.success("Budget created.");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Budgets"
        description="Shared and private budget envelopes with threshold monitoring and simple what-if planning."
      />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="grid gap-4">
          {budgets.map((budget) => {
            const progress = Math.round((budget.spent / budget.limit) * 100);
            return (
              <Card key={budget.id} className="border-border/60 bg-card/78">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold">{budget.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {budget.category} · {budget.owner} · threshold {budget.alertThreshold}%
                      </p>
                    </div>
                    <Badge className="rounded-full bg-primary/10 text-primary hover:bg-primary/10">
                      {progress}%
                    </Badge>
                  </div>
                  <Progress value={progress} className="mt-4 h-2.5" />
                  <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                    <span>{formatCurrency(budget.spent)} spent</span>
                    <span>{formatCurrency(budget.limit)} planned</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Create a budget envelope</CardTitle>
            <CardDescription>
              Demo form for the shared budget setup flow that would normally persist via Supabase.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={addBudget}>
              <div className="space-y-2">
                <Label htmlFor="budget-name">Budget name</Label>
                <Input
                  id="budget-name"
                  value={draft.name}
                  onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Weekend meals"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget-category">Category</Label>
                <Input
                  id="budget-category"
                  value={draft.category}
                  onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
                  placeholder="Dining"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget-limit">Monthly limit</Label>
                <Input
                  id="budget-limit"
                  type="number"
                  value={draft.limit}
                  onChange={(event) => setDraft((current) => ({ ...current, limit: event.target.value }))}
                  placeholder="150"
                />
              </div>
              <Button type="submit" className="rounded-full">
                Save budget
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function GoalsScreen() {
  const [goals, setGoals] = useState(savingsGoals);
  const [draft, setDraft] = useState({ name: "", target: "", monthlyContribution: "" });

  function addGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!draft.name || !draft.target || !draft.monthlyContribution) {
      toast.error("Complete the goal form first.");
      return;
    }

    const nextGoal: SavingsGoal = {
      id: `goal-${goals.length + 1}`,
      name: draft.name,
      owner: "shared",
      target: Number(draft.target),
      current: 0,
      dueDate: "2026-12-31",
      monthlyContribution: Number(draft.monthlyContribution),
    };

    setGoals((current) => [...current, nextGoal]);
    setDraft({ name: "", target: "", monthlyContribution: "" });
    toast.success("Goal added to the roadmap.");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Savings goals"
        description="Track funded progress, due dates, and monthly contribution pacing across shared and private goals."
      />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <div className="grid gap-4">
          {goals.map((goal) => {
            const progress = Math.round((goal.current / goal.target) * 100);
            return (
              <Card key={goal.id} className="border-border/60 bg-card/78">
                <CardContent className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold">{goal.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {goal.owner} · due {formatShortDate(goal.dueDate)}
                      </p>
                    </div>
                    <Goal className="size-5 text-primary" />
                  </div>
                  <Progress value={progress} className="h-2.5" />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{formatCurrency(goal.current)} funded</span>
                    <span>{formatCurrency(goal.target)} target</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Add a new savings goal</CardTitle>
            <CardDescription>
              Demo goal creation with the same input shape the eventual database model expects.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={addGoal}>
              <div className="space-y-2">
                <Label htmlFor="goal-name">Goal name</Label>
                <Input
                  id="goal-name"
                  value={draft.name}
                  onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Laptop upgrade"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="goal-target">Target</Label>
                  <Input
                    id="goal-target"
                    type="number"
                    value={draft.target}
                    onChange={(event) => setDraft((current) => ({ ...current, target: event.target.value }))}
                    placeholder="1600"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal-contribution">Monthly contribution</Label>
                  <Input
                    id="goal-contribution"
                    type="number"
                    value={draft.monthlyContribution}
                    onChange={(event) =>
                      setDraft((current) => ({ ...current, monthlyContribution: event.target.value }))
                    }
                    placeholder="140"
                  />
                </div>
              </div>
              <Button type="submit" className="rounded-full">
                Save goal
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function AccountsScreen() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Linked accounts"
        description="Plaid-ready account inventory, recurring payment tracking, and live-to-demo integration status."
        aside={
          <Badge className="rounded-full bg-primary/10 px-4 py-1.5 text-primary hover:bg-primary/10">
            {plaidConnection.mode} mode
          </Badge>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Account connections</CardTitle>
            <CardDescription>These rows represent the Plaid-linked accounts the owner can manage.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {linkedAccounts.map((account) => (
              <div
                key={account.id}
                className="flex items-center justify-between rounded-[1.4rem] border border-border/60 bg-background/70 px-4 py-4"
              >
                <div>
                  <p className="font-semibold">{account.accountName}</p>
                  <p className="text-sm text-muted-foreground">
                    {account.institution} · {account.type}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(account.balance)}</p>
                  <Badge variant="outline" className="mt-2 rounded-full">
                    {account.syncStatus}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-border/60 bg-card/78">
            <CardHeader>
              <CardTitle>Plaid bridge status</CardTitle>
              <CardDescription>Ready for sandbox keys, with graceful demo fallback when env vars are missing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>Linked institutions: {plaidConnection.linkedInstitutions}</p>
              <p>Next sync window: {new Date(plaidConnection.nextSync).toLocaleString()}</p>
              <p>
                Missing live credentials: {plaidConnection.missingCredentials ? "yes" : "no"}
              </p>
              <Button
                className="mt-2 rounded-full"
                onClick={() => toast.success("Demo Plaid link token generated.")}
              >
                Generate demo link token
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/78">
            <CardHeader>
              <CardTitle>Recurring payments</CardTitle>
              <CardDescription>Useful for pre-payday forecasting and anomaly detection.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {recurringPayments.map((payment) => (
                <div key={payment.id} className="rounded-[1.4rem] border border-border/60 bg-background/70 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">{payment.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {payment.category} · next run {formatShortDate(payment.nextRun)}
                      </p>
                    </div>
                    <p className="font-semibold">{formatCurrency(payment.amount)}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function InsightsScreen() {
  const allocation = useMemo(
    () => categoryInsights.map((entry, index) => ({ ...entry, fill: `var(--color-chart-${(index % 4) + 1})` })),
    [],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Insights"
        description="Category variance, planning drift, and higher-confidence money decisions across the household."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Budget vs spend</CardTitle>
            <CardDescription>Category comparison so adjustments can happen before threshold alerts hit.</CardDescription>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryInsights}>
                <CartesianGrid vertical={false} strokeDasharray="4 4" />
                <XAxis dataKey="category" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="amount" fill="var(--color-chart-1)" radius={[10, 10, 0, 0]} />
                <Bar dataKey="budget" fill="var(--color-chart-2)" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Allocation mix</CardTitle>
            <CardDescription>Where the current month is actually going.</CardDescription>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={allocation} dataKey="amount" nameKey="category" innerRadius={68} outerRadius={102}>
                  {allocation.map((entry) => (
                    <Cell key={entry.category} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/60 bg-card/78">
        <CardHeader>
          <CardTitle>Recommendations</CardTitle>
          <CardDescription>Human-readable actions generated from the current demo dataset.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.6rem] border border-border/60 bg-background/70 p-4">
            <p className="font-semibold">Shift savings pace</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Emergency funding is ahead of plan. Move one week of contribution into the travel goal.
            </p>
          </div>
          <div className="rounded-[1.6rem] border border-border/60 bg-background/70 p-4">
            <p className="font-semibold">Refine grocery rule</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Bulk orders are front-loading spend. Create a category rule that separates pantry stock-ups from weekly restocks.
            </p>
          </div>
          <div className="rounded-[1.6rem] border border-border/60 bg-background/70 p-4">
            <p className="font-semibold">Clear uncategorized credit rows</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              One pending credit transaction needs labeling before the account sync can be marked healthy.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function HouseholdScreen() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Household workspace"
        description="Roles, permissions, and the shared operating rhythm for collaborative money management."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Members</CardTitle>
            <CardDescription>Role-aware view of who can act on which part of the system.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {householdMembers.map((member) => (
              <div
                key={member.id}
                className="rounded-[1.5rem] border border-border/60 bg-background/70 px-4 py-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.budgetFocus}</p>
                  </div>
                  <Badge variant="outline" className="rounded-full">
                    {member.role}
                  </Badge>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.permissions.map((permission) => (
                    <Badge key={permission} className="rounded-full bg-primary/10 text-primary hover:bg-primary/10">
                      {permission}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Shared rituals</CardTitle>
            <CardDescription>How Mikuu frames the weekly household money review.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="border-border/70 bg-background/75">
              <Users className="size-4" />
              <AlertTitle>Weekly 15-minute sync</AlertTitle>
              <AlertDescription>
                Review groceries, utilities, and upcoming recurring payments before the weekend.
              </AlertDescription>
            </Alert>
            <Alert className="border-border/70 bg-background/75">
              <Target className="size-4" />
              <AlertTitle>Goal rebalance once a month</AlertTitle>
              <AlertDescription>
                Move overflow from emergency funding into shorter-term plans when the variance stays positive.
              </AlertDescription>
            </Alert>
            <Alert className="border-border/70 bg-background/75">
              <ArrowUpRight className="size-4" />
              <AlertTitle>Owner-only export window</AlertTitle>
              <AlertDescription>
                Keep CSV exports and Plaid reconnect tasks limited to the owner role.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function SettingsScreen() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings and implementation status"
        description="The technical edges that make this repo deployable once credentials are available."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Supabase env</CardTitle>
            <CardDescription>Required for real auth and persistence.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>`NEXT_PUBLIC_SUPABASE_URL`</p>
            <p>`NEXT_PUBLIC_SUPABASE_ANON_KEY`</p>
            <p>`SUPABASE_SERVICE_ROLE_KEY`</p>
          </CardContent>
        </Card>
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Plaid env</CardTitle>
            <CardDescription>Required to move from demo mode into sandbox sync.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>`PLAID_CLIENT_ID`</p>
            <p>`PLAID_SECRET`</p>
            <p>`PLAID_ENV=sandbox`</p>
          </CardContent>
        </Card>
        <Card className="border-border/60 bg-card/78">
          <CardHeader>
            <CardTitle>Security stance</CardTitle>
            <CardDescription>Row-level boundaries expected in the final deployment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Owner can invite and manage household entities.</p>
            <p>Members can view shared budgets and submit expenses.</p>
            <p>Exports and credential actions remain owner-only.</p>
          </CardContent>
        </Card>
      </div>

      <Alert className="border-border/70 bg-primary/6">
        <ShieldCheck className="size-4" />
        <AlertTitle>Demo mode is active by design</AlertTitle>
        <AlertDescription>
          This repo runs end-to-end without secrets. Once env vars are added, the Supabase and Plaid adapters can replace the seeded in-memory layer incrementally.
        </AlertDescription>
      </Alert>
    </div>
  );
}

export function OnboardingScreen() {
  const [completed, setCompleted] = useState<number[]>([0, 1]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Implementation onboarding"
        description="A practical checklist for taking the demo build into a real sandbox-backed environment."
      />

      <div className="grid gap-4">
        {onboardingChecklist.map((step, index) => {
          const isComplete = completed.includes(index);

          return (
            <Card key={step} className="border-border/60 bg-card/78">
              <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold">{step}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Marking this complete updates only the demo state, but mirrors a real rollout checklist.
                    </p>
                  </div>
                </div>
                <Button
                  variant={isComplete ? "outline" : "default"}
                  className="rounded-full"
                  onClick={() =>
                    setCompleted((current) =>
                      isComplete ? current.filter((value) => value !== index) : [...current, index],
                    )
                  }
                >
                  {isComplete ? "Completed" : "Mark complete"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
