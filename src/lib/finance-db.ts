import type {
  BudgetItem,
  FinanceInsight,
  FinanceSnapshot,
  SavingsGoalItem,
  SubscriptionItem,
  TransactionItem,
} from "@/components/finance/types";
import { query } from "./db";

export async function ensureUserFinanceSeeded(userId: string): Promise<void> {
  const existing = await query<{ count: string }>(
    `
      SELECT (
        (SELECT COUNT(*) FROM finance_budgets WHERE user_id = $1) +
        (SELECT COUNT(*) FROM finance_transactions WHERE user_id = $1) +
        (SELECT COUNT(*) FROM finance_subscriptions WHERE user_id = $1) +
        (SELECT COUNT(*) FROM finance_savings_goals WHERE user_id = $1)
      )::text AS count
    `,
    [userId],
  );

  if (Number(existing.rows[0]?.count ?? "0") > 0) {
    return;
  }

  await query(
    `
      INSERT INTO finance_budgets (user_id, category, monthly_limit)
      VALUES
        ($1, 'Dining', 450),
        ($1, 'Groceries', 600),
        ($1, 'Housing & Utilities', 1850),
        ($1, 'Transport', 250),
        ($1, 'Software & AI', 180)
      ON CONFLICT (user_id, category) DO NOTHING
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO finance_transactions (user_id, title, amount, type, category, occurred_on)
      VALUES
        ($1, 'Monthly Salary', 11200, 'income', 'Salary', CURRENT_DATE - INTERVAL '10 days'),
        ($1, 'Freelance Advisory', 1400, 'income', 'Consulting', CURRENT_DATE - INTERVAL '4 days'),
        ($1, 'Apartment Rent & Fiber', 1850, 'expense', 'Housing & Utilities', CURRENT_DATE - INTERVAL '9 days'),
        ($1, 'Whole Foods Market', 184.50, 'expense', 'Groceries', CURRENT_DATE - INTERVAL '5 days'),
        ($1, 'Team Lunch & Coffee', 142.00, 'expense', 'Dining', CURRENT_DATE - INTERVAL '2 days'),
        ($1, 'Dinner Out', 226.00, 'expense', 'Dining', CURRENT_DATE - INTERVAL '1 day'),
        ($1, 'Metro & Rideshare', 94.00, 'expense', 'Transport', CURRENT_DATE - INTERVAL '3 days')
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO finance_subscriptions (user_id, name, amount, billing_cycle, status, next_billing_date)
      VALUES
        ($1, 'Cloud Hosting', 48, 'monthly', 'active', CURRENT_DATE + INTERVAL '8 days'),
        ($1, 'Gym Membership', 85, 'monthly', 'active', CURRENT_DATE + INTERVAL '12 days'),
        ($1, 'Design Suite Pro', 54, 'monthly', 'paused', CURRENT_DATE + INTERVAL '18 days'),
        ($1, 'Music Streaming', 12, 'monthly', 'active', CURRENT_DATE + INTERVAL '21 days')
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO finance_savings_goals (user_id, title, target_amount, current_amount, target_date)
      VALUES
        ($1, 'Emergency Fund', 15000, 9400, CURRENT_DATE + INTERVAL '180 days'),
        ($1, 'Home Upgrade', 6000, 2850, CURRENT_DATE + INTERVAL '120 days'),
        ($1, 'Travel Reserve', 3500, 1900, CURRENT_DATE + INTERVAL '90 days')
    `,
    [userId],
  );
}

function buildInsights(
  budgets: BudgetItem[],
  subscriptions: SubscriptionItem[],
  savingsGoals: SavingsGoalItem[],
  availableCashflow: number,
): FinanceInsight[] {
  const insights: FinanceInsight[] = [];

  for (const b of budgets) {
    if (b.monthlyLimit > 0 && b.spent >= b.monthlyLimit * 0.8) {
      const pct = Math.round((b.spent / b.monthlyLimit) * 100);
      insights.push({
        id: `budget-${b.id}`,
        severity: pct >= 100 ? "warning" : "info",
        category: b.category,
        title: `${b.category} is at ${pct}% of monthly limit`,
        detail: `Spent $${b.spent.toFixed(0)} of $${b.monthlyLimit.toFixed(0)}. Keep remaining spend tight this cycle.`,
      });
    }
  }

  const pausedSubs = subscriptions.filter((s) => s.status === "paused");
  if (pausedSubs.length > 0) {
    const saved = pausedSubs.reduce(
      (sum, s) => sum + (s.billingCycle === "yearly" ? s.amount / 12 : s.amount),
      0,
    );
    insights.push({
      id: "paused-subs",
      severity: "positive",
      category: "Subscriptions",
      title: `${pausedSubs.length} paused subscription saving $${saved.toFixed(0)}/mo`,
      detail: `Consider cancelling unused tools permanently if you do not plan to resume them.`,
    });
  }

  if (availableCashflow > 0 && savingsGoals.length > 0) {
    const topGoal = savingsGoals[0];
    const remaining = Math.max(0, topGoal.targetAmount - topGoal.currentAmount);
    insights.push({
      id: "cashflow-goal",
      severity: "positive",
      category: "Savings",
      title: `$${availableCashflow.toFixed(0)} positive cashflow available`,
      detail: `Allocating $300 toward "${topGoal.title}" leaves $${Math.max(0, remaining - 300).toFixed(0)} to reach target.`,
    });
  }

  return insights;
}

export async function getFinanceSnapshot(userId: string): Promise<FinanceSnapshot> {
  await ensureUserFinanceSeeded(userId);

  const [budgetsRes, txRes, subsRes, goalsRes] = await Promise.all([
    query<{ id: string; category: string; monthly_limit: string; spent: string }>(
      `
        SELECT
          b.id,
          b.category,
          b.monthly_limit::text,
          COALESCE(SUM(t.amount) FILTER (WHERE t.type = 'expense'), 0)::text AS spent
        FROM finance_budgets b
        LEFT JOIN finance_transactions t
          ON t.user_id = b.user_id AND LOWER(t.category) = LOWER(b.category)
        WHERE b.user_id = $1
        GROUP BY b.id, b.category, b.monthly_limit
        ORDER BY b.created_at ASC
      `,
      [userId],
    ),
    query<{
      id: string;
      title: string;
      amount: string;
      type: "income" | "expense";
      category: string;
      occurred_on: Date;
    }>(
      `
        SELECT id, title, amount::text, type, category, occurred_on
        FROM finance_transactions
        WHERE user_id = $1
        ORDER BY occurred_on DESC, created_at DESC
      `,
      [userId],
    ),
    query<{
      id: string;
      name: string;
      amount: string;
      billing_cycle: "monthly" | "yearly";
      status: "active" | "paused" | "cancelled";
      next_billing_date: Date;
    }>(
      `
        SELECT id, name, amount::text, billing_cycle, status, next_billing_date
        FROM finance_subscriptions
        WHERE user_id = $1
        ORDER BY created_at DESC
      `,
      [userId],
    ),
    query<{
      id: string;
      title: string;
      target_amount: string;
      current_amount: string;
      target_date: Date | null;
    }>(
      `
        SELECT id, title, target_amount::text, current_amount::text, target_date
        FROM finance_savings_goals
        WHERE user_id = $1
        ORDER BY created_at ASC
      `,
      [userId],
    ),
  ]);

  const budgets: BudgetItem[] = budgetsRes.rows.map((r) => ({
    id: r.id,
    category: r.category,
    monthlyLimit: Number(r.monthly_limit),
    spent: Number(r.spent),
  }));

  const transactions: TransactionItem[] = txRes.rows.map((r) => ({
    id: r.id,
    title: r.title,
    amount: Number(r.amount),
    type: r.type,
    category: r.category,
    occurredOn: r.occurred_on.toISOString().slice(0, 10),
  }));

  const subscriptions: SubscriptionItem[] = subsRes.rows.map((r) => ({
    id: r.id,
    name: r.name,
    amount: Number(r.amount),
    billingCycle: r.billing_cycle,
    status: r.status,
    nextBillingDate: r.next_billing_date.toISOString().slice(0, 10),
  }));

  const savingsGoals: SavingsGoalItem[] = goalsRes.rows.map((r) => ({
    id: r.id,
    title: r.title,
    targetAmount: Number(r.target_amount),
    currentAmount: Number(r.current_amount),
    targetDate: r.target_date ? r.target_date.toISOString().slice(0, 10) : null,
  }));

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const availableCashflow = totalIncome - totalExpenses;
  const totalBudgetLimit = budgets.reduce((sum, b) => sum + b.monthlyLimit, 0);
  const monthlySubscriptionCost = subscriptions
    .filter((s) => s.status === "active")
    .reduce((sum, s) => sum + (s.billingCycle === "yearly" ? s.amount / 12 : s.amount), 0);
  const totalSavingsCurrent = savingsGoals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalSavingsTarget = savingsGoals.reduce((sum, g) => sum + g.targetAmount, 0);

  const insights = buildInsights(budgets, subscriptions, savingsGoals, availableCashflow);

  return {
    totalIncome,
    totalExpenses,
    availableCashflow,
    totalBudgetLimit,
    monthlySubscriptionCost,
    totalSavingsCurrent,
    totalSavingsTarget,
    budgets,
    transactions,
    subscriptions,
    savingsGoals,
    insights,
  };
}
