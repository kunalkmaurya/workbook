import { NextResponse } from "next/server";
import type { TodoBucket } from "@/components/todos/types";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getTodosSnapshot } from "@/lib/todos-db";

const BUCKETS = new Set<TodoBucket>(["today", "inbox", "errands", "home", "waiting"]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = (await request.json()) as { done?: unknown; bucket?: unknown };

  if (typeof body.done === "boolean") {
    const res = await query(
      "UPDATE todo_items SET done = $1 WHERE id = $2 AND user_id = $3 RETURNING id",
      [body.done, id, user.id],
    );
    if (res.rows.length === 0) return NextResponse.json({ error: "Task not found." }, { status: 404 });
  } else if (typeof body.bucket === "string" && BUCKETS.has(body.bucket as TodoBucket)) {
    const res = await query(
      "UPDATE todo_items SET bucket = $1 WHERE id = $2 AND user_id = $3 RETURNING id",
      [body.bucket, id, user.id],
    );
    if (res.rows.length === 0) return NextResponse.json({ error: "Task not found." }, { status: 404 });
  } else {
    return NextResponse.json({ error: "Valid update field required." }, { status: 400 });
  }

  const snapshot = await getTodosSnapshot(user.id);
  return NextResponse.json({ items: snapshot.items });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const res = await query(
    "DELETE FROM todo_items WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Task not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
