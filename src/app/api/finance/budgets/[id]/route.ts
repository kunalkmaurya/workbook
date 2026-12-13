import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getFinanceSnapshot } from "@/lib/finance-db";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = (await request.json()) as { monthlyLimit?: unknown };
  const monthlyLimit = Number(body.monthlyLimit);

  if (!Number.isFinite(monthlyLimit) || monthlyLimit < 0) {
    return NextResponse.json({ error: "Invalid monthly limit." }, { status: 400 });
  }

  const res = await query(
    "UPDATE finance_budgets SET monthly_limit = $1 WHERE id = $2 AND user_id = $3 RETURNING id",
    [monthlyLimit, id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Budget not found." }, { status: 404 });
  }

  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ budgets: snapshot.budgets });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const res = await query(
    "DELETE FROM finance_budgets WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Budget not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
