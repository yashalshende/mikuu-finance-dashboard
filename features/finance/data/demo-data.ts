import {
  AppIntegrationState,
  CategoryInsight,
  DemoUser,
  FinanceAlert,
  FinanceBudget,
  FinanceRole,
  FinanceTransaction,
  HouseholdMember,
  LinkedAccount,
  MonthlyCashflow,
  RecurringPayment,
  SavingsGoal,
} from "@/features/finance/types";

export const financeUsers: Record<FinanceRole, DemoUser> = {
  owner: {
    id: "user-owner",
    name: "Yash Shende",
    email: "owner@mikuu.app",
    role: "owner",
    householdName: "Mikuu Home Ledger",
    location: "Pune, India",
  },
  member: {
    id: "user-member",
    name: "Aarya Shende",
    email: "member@mikuu.app",
    role: "member",
    householdName: "Mikuu Home Ledger",
    location: "Pune, India",
  },
};

export const linkedAccounts: LinkedAccount[] = [
  {
    id: "acc-1",
    institution: "HDFC Bank",
    accountName: "Joint Bills Checking",
    type: "checking",
    balance: 3480,
    trend: "up",
    syncStatus: "sandbox",
  },
  {
    id: "acc-2",
    institution: "ICICI Bank",
    accountName: "Emergency Reserve",
    type: "savings",
    balance: 8920,
    trend: "up",
    syncStatus: "sandbox",
  },
  {
    id: "acc-3",
    institution: "Axis Bank",
    accountName: "Rewards Credit",
    type: "credit",
    balance: -740,
    trend: "down",
    syncStatus: "attention",
  },
];

export const financeTransactions: FinanceTransaction[] = [
  {
    id: "txn-1",
    date: "2026-05-18",
    merchant: "BigBasket",
    category: "Groceries",
    amount: 124,
    direction: "out",
    accountId: "acc-1",
    status: "cleared",
    shared: true,
  },
  {
    id: "txn-2",
    date: "2026-05-17",
    merchant: "Salary Credit",
    category: "Income",
    amount: 2350,
    direction: "in",
    accountId: "acc-1",
    status: "cleared",
    shared: true,
  },
  {
    id: "txn-3",
    date: "2026-05-16",
    merchant: "Airtel Fiber",
    category: "Utilities",
    amount: 48,
    direction: "out",
    accountId: "acc-1",
    status: "pending",
    shared: true,
  },
  {
    id: "txn-4",
    date: "2026-05-15",
    merchant: "Fuel Station",
    category: "Transport",
    amount: 36,
    direction: "out",
    accountId: "acc-3",
    status: "cleared",
    shared: false,
  },
  {
    id: "txn-5",
    date: "2026-05-14",
    merchant: "Urban Company",
    category: "Home Care",
    amount: 62,
    direction: "out",
    accountId: "acc-1",
    status: "cleared",
    shared: true,
    note: "AC servicing split across household budget",
  },
];

export const financeBudgets: FinanceBudget[] = [
  {
    id: "budget-1",
    name: "Shared essentials",
    category: "Groceries",
    cadence: "monthly",
    owner: "shared",
    limit: 560,
    spent: 402,
    alertThreshold: 80,
  },
  {
    id: "budget-2",
    name: "Transport float",
    category: "Transport",
    cadence: "monthly",
    owner: "private",
    limit: 180,
    spent: 134,
    alertThreshold: 75,
  },
  {
    id: "budget-3",
    name: "Utilities and internet",
    category: "Utilities",
    cadence: "monthly",
    owner: "shared",
    limit: 210,
    spent: 152,
    alertThreshold: 85,
  },
];

export const savingsGoals: SavingsGoal[] = [
  {
    id: "goal-1",
    name: "Goa anniversary trip",
    owner: "shared",
    target: 2200,
    current: 1380,
    dueDate: "2026-09-30",
    monthlyContribution: 240,
  },
  {
    id: "goal-2",
    name: "Emergency reserve",
    owner: "shared",
    target: 6000,
    current: 4260,
    dueDate: "2026-12-31",
    monthlyContribution: 320,
  },
  {
    id: "goal-3",
    name: "New desk setup",
    owner: "private",
    target: 850,
    current: 300,
    dueDate: "2026-08-15",
    monthlyContribution: 110,
  },
];

export const recurringPayments: RecurringPayment[] = [
  {
    id: "rec-1",
    name: "Apartment rent",
    category: "Housing",
    amount: 740,
    nextRun: "2026-06-01",
  },
  {
    id: "rec-2",
    name: "Netflix Family",
    category: "Subscriptions",
    amount: 14,
    nextRun: "2026-05-27",
  },
  {
    id: "rec-3",
    name: "SIP auto-save",
    category: "Investing",
    amount: 120,
    nextRun: "2026-05-25",
  },
];

export const householdMembers: HouseholdMember[] = [
  {
    id: "member-1",
    name: "Yash Shende",
    role: "owner",
    budgetFocus: "Cashflow and recurring bills",
    permissions: ["Manage budgets", "Invite members", "Export data"],
  },
  {
    id: "member-2",
    name: "Aarya Shende",
    role: "member",
    budgetFocus: "Groceries and savings goals",
    permissions: ["View shared budgets", "Log expenses", "Comment on goals"],
  },
];

export const financeAlerts: FinanceAlert[] = [
  {
    id: "alert-1",
    title: "Groceries reached 72% of plan",
    body: "Spending is higher this week after the monthly bulk order. Watch fresh produce top-ups.",
    severity: "warning",
    action: "Review budget",
  },
  {
    id: "alert-2",
    title: "Axis credit sync needs attention",
    body: "Sandbox link is active, but one pending transaction has not been categorized yet.",
    severity: "info",
    action: "Open accounts",
  },
  {
    id: "alert-3",
    title: "Emergency reserve is ahead of target",
    body: "You can shift part of next month’s contribution into the anniversary travel goal.",
    severity: "critical",
    action: "Rebalance goals",
  },
];

export const monthlyCashflow: MonthlyCashflow[] = [
  { month: "Jan", income: 3200, spend: 2140, savings: 1060 },
  { month: "Feb", income: 3180, spend: 2285, savings: 895 },
  { month: "Mar", income: 3340, spend: 2410, savings: 930 },
  { month: "Apr", income: 3480, spend: 2520, savings: 960 },
  { month: "May", income: 3520, spend: 2380, savings: 1140 },
];

export const categoryInsights: CategoryInsight[] = [
  { category: "Groceries", amount: 402, budget: 560, variance: -158 },
  { category: "Utilities", amount: 152, budget: 210, variance: -58 },
  { category: "Transport", amount: 134, budget: 180, variance: -46 },
  { category: "Subscriptions", amount: 32, budget: 40, variance: -8 },
];

export const plaidConnection: AppIntegrationState = {
  mode: "demo",
  linkedInstitutions: 3,
  nextSync: "2026-05-20T08:30:00Z",
  missingCredentials: true,
};

export const onboardingChecklist = [
  "Confirm Supabase env vars and auth redirect URLs",
  "Run the SQL schema and seed household starter rows",
  "Switch Plaid mode from demo to sandbox once keys are available",
  "Configure category rules for groceries, utilities, and savings transfers",
  "Invite the second household member and verify shared budget visibility",
];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value > 999 ? 0 : 2,
  }).format(value);
}

export function formatShortDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export function totalAvailableCash() {
  return linkedAccounts.reduce((sum, account) => sum + account.balance, 0);
}
