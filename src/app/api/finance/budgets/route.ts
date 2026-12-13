import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getFinanceSnapshot } from "@/lib/finance-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ budgets: snapshot.budgets });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as { category?: unknown; monthlyLimit?: unknown };
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const monthlyLimit = Number(body.monthlyLimit);

  if (category.length < 2 || !Number.isFinite(monthlyLimit) || monthlyLimit < 0) {
    return NextResponse.json({ error: "Valid category and non-negative limit required." }, { status: 400 });
  }

  await query(
    `
      INSERT INTO finance_budgets (user_id, category, monthly_limit)
      VALUES ($1, $2, $3)
      ON CONFLICT (user_id, category)
      DO UPDATE SET monthly_limit = EXCLUDED.monthly_limit
    `,
    [user.id, category, monthlyLimit],
  );

  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ budgets: snapshot.budgets }, { status: 201 });
}
