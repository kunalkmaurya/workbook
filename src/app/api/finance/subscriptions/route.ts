import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getFinanceSnapshot } from "@/lib/finance-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ subscriptions: snapshot.subscriptions });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    name?: unknown;
    amount?: unknown;
    billingCycle?: unknown;
    nextBillingDate?: unknown;
  };

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const amount = Number(body.amount);
  const billingCycle =
    body.billingCycle === "monthly" || body.billingCycle === "yearly"
      ? body.billingCycle
      : "monthly";
  const nextBillingDate =
    typeof body.nextBillingDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.nextBillingDate)
      ? body.nextBillingDate
      : new Date().toISOString().slice(0, 10);

  if (name.length < 2 || !Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ error: "Valid name and amount required." }, { status: 400 });
  }

  await query(
    `
      INSERT INTO finance_subscriptions (user_id, name, amount, billing_cycle, status, next_billing_date)
      VALUES ($1, $2, $3, $4, 'active', $5)
    `,
    [user.id, name, amount, billingCycle, nextBillingDate],
  );

  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ subscriptions: snapshot.subscriptions }, { status: 201 });
}
