export type BudgetItem = {
  id: string;
  category: string;
  monthlyLimit: number;
  spent: number;
};

export type TransactionItem = {
  id: string;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  occurredOn: string;
};

export type SubscriptionItem = {
  id: string;
  name: string;
  amount: number;
  billingCycle: "monthly" | "yearly";
  status: "active" | "paused" | "cancelled";
  nextBillingDate: string;
};

export type SavingsGoalItem = {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string | null;
};

export type FinanceInsight = {
  id: string;
  severity: "info" | "warning" | "positive";
  category: string;
  title: string;
  detail: string;
};

export type FinanceSnapshot = {
  totalIncome: number;
  totalExpenses: number;
  availableCashflow: number;
  totalBudgetLimit: number;
  monthlySubscriptionCost: number;
  totalSavingsCurrent: number;
  totalSavingsTarget: number;
  budgets: BudgetItem[];
  transactions: TransactionItem[];
  subscriptions: SubscriptionItem[];
  savingsGoals: SavingsGoalItem[];
  insights: FinanceInsight[];
};
