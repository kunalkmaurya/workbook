import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getFinanceSnapshot } from "@/lib/finance-db";

const ALLOWED_STATUS = new Set(["active", "paused", "cancelled"]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = (await request.json()) as { status?: unknown };
  const status = typeof body.status === "string" ? body.status : "";

  if (!ALLOWED_STATUS.has(status)) {
    return NextResponse.json({ error: "Invalid subscription status." }, { status: 400 });
  }

  const res = await query(
    "UPDATE finance_subscriptions SET status = $1 WHERE id = $2 AND user_id = $3 RETURNING id",
    [status, id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Subscription not found." }, { status: 404 });
  }

  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ subscriptions: snapshot.subscriptions });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const res = await query(
    "DELETE FROM finance_subscriptions WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Subscription not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
