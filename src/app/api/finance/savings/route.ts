import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getFinanceSnapshot } from "@/lib/finance-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ savingsGoals: snapshot.savingsGoals });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    title?: unknown;
    targetAmount?: unknown;
    currentAmount?: unknown;
    targetDate?: unknown;
  };

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const targetAmount = Number(body.targetAmount);
  const currentAmount = Number(body.currentAmount ?? 0);
  const targetDate =
    typeof body.targetDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.targetDate)
      ? body.targetDate
      : null;

  if (
    title.length < 2 ||
    !Number.isFinite(targetAmount) ||
    targetAmount <= 0 ||
    !Number.isFinite(currentAmount) ||
    currentAmount < 0
  ) {
    return NextResponse.json({ error: "Valid title and amounts required." }, { status: 400 });
  }

  await query(
    `
      INSERT INTO finance_savings_goals (user_id, title, target_amount, current_amount, target_date)
      VALUES ($1, $2, $3, $4, $5)
    `,
    [user.id, title, targetAmount, currentAmount, targetDate],
  );

  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ savingsGoals: snapshot.savingsGoals }, { status: 201 });
}
