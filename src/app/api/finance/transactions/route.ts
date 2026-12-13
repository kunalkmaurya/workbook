import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getFinanceSnapshot } from "@/lib/finance-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ transactions: snapshot.transactions });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    title?: unknown;
    amount?: unknown;
    type?: unknown;
    category?: unknown;
    occurredOn?: unknown;
  };

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const amount = Number(body.amount);
  const type = body.type === "income" || body.type === "expense" ? body.type : null;
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const occurredOn =
    typeof body.occurredOn === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.occurredOn)
      ? body.occurredOn
      : new Date().toISOString().slice(0, 10);

  if (title.length < 2 || !type || category.length < 2 || !Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ error: "Please provide valid transaction details." }, { status: 400 });
  }

  await query(
    `
      INSERT INTO finance_transactions (user_id, title, amount, type, category, occurred_on)
      VALUES ($1, $2, $3, $4, $5, $6)
    `,
    [user.id, title, amount, type, category, occurredOn],
  );

  const snapshot = await getFinanceSnapshot(user.id);
  return NextResponse.json({ transactions: snapshot.transactions }, { status: 201 });
}
