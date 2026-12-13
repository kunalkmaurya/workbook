import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getWorkSnapshot } from "@/lib/work-db";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = (await request.json()) as { completed?: unknown };
  if (typeof body.completed !== "boolean") {
    return NextResponse.json({ error: "Boolean completed flag required." }, { status: 400 });
  }

  const res = await query(
    "UPDATE work_deadlines SET completed = $1 WHERE id = $2 AND user_id = $3 RETURNING id",
    [body.completed, id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Deadline not found." }, { status: 404 });
  }

  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ deadlines: snapshot.deadlines });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const res = await query(
    "DELETE FROM work_deadlines WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Deadline not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
