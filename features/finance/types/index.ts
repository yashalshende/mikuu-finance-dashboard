export type FinanceRole = "owner" | "member";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  role: FinanceRole;
  householdName: string;
  location: string;
};

export type LinkedAccount = {
  id: string;
  institution: string;
  accountName: string;
  type: "checking" | "savings" | "credit";
  balance: number;
  trend: "up" | "down";
  syncStatus: "sandbox" | "live" | "attention";
};

export type FinanceTransaction = {
  id: string;
  date: string;
  merchant: string;
  category: string;
  amount: number;
  direction: "in" | "out";
  accountId: string;
  status: "cleared" | "pending";
  shared: boolean;
  note?: string;
};

export type FinanceBudget = {
  id: string;
  name: string;
  category: string;
  cadence: "monthly" | "weekly";
  owner: "shared" | "private";
  limit: number;
  spent: number;
  alertThreshold: number;
};

export type SavingsGoal = {
  id: string;
  name: string;
  owner: "shared" | "private";
  target: number;
  current: number;
  dueDate: string;
  monthlyContribution: number;
};

export type RecurringPayment = {
  id: string;
  name: string;
  category: string;
  amount: number;
  nextRun: string;
};

export type HouseholdMember = {
  id: string;
  name: string;
  role: FinanceRole;
  budgetFocus: string;
  permissions: string[];
};

export type FinanceAlert = {
  id: string;
  title: string;
  body: string;
  severity: "info" | "warning" | "critical";
  action: string;
};

export type MonthlyCashflow = {
  month: string;
  income: number;
  spend: number;
  savings: number;
};

export type CategoryInsight = {
  category: string;
  amount: number;
  budget: number;
  variance: number;
};

export type AppIntegrationState = {
  mode: "demo" | "sandbox" | "live";
  linkedInstitutions: number;
  nextSync: string;
  missingCredentials: boolean;
};

export type Database = {
  public: {
    Tables: {
      households: {
        Row: {
          id: string;
          name: string;
          owner_id: string;
        };
      };
      budgets: {
        Row: {
          id: string;
          household_id: string;
          name: string;
          owner_scope: "shared" | "private";
          limit_amount: number;
          spent_amount: number;
        };
      };
      transactions: {
        Row: {
          id: string;
          household_id: string;
          merchant: string;
          amount: number;
          category: string;
          direction: "in" | "out";
          occurred_on: string;
        };
      };
    };
  };
};
