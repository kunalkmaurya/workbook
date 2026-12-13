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
  const body = (await request.json()) as { delta?: unknown };
  const delta = Number(body.delta);

  if (!Number.isFinite(delta)) {
    return NextResponse.json({ error: "Valid contribution amount required." }, { status: 400 });
  }

  const res = await query(
    `
      UPDATE finance_savings_goals
      SET current_amount = GREATEST(0, current_amount + $1)
      WHERE id = $2 AND user_id = $3
      RETURNING id
    `,
    [delta, id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Savings goal not found." }, { status: 404 });
  }

  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ savingsGoals: snapshot.savingsGoals });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const res = await query(
    "DELETE FROM finance_savings_goals WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Savings goal not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
