import { NextResponse } from "next/server";
import type { TodoBucket, TodoPriority } from "@/components/todos/types";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getTodosSnapshot } from "@/lib/todos-db";

const BUCKETS = new Set<TodoBucket>(["today", "inbox", "errands", "home", "waiting"]);
const PRIORITIES = new Set<TodoPriority>(["high", "medium", "low"]);

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getTodosSnapshot(user.id);
  return NextResponse.json({ items: snapshot.items });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    title?: unknown;
    bucket?: unknown;
    priority?: unknown;
  };

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const bucket =
    typeof body.bucket === "string" && BUCKETS.has(body.bucket as TodoBucket)
      ? (body.bucket as TodoBucket)
      : "inbox";
  const priority =
    typeof body.priority === "string" && PRIORITIES.has(body.priority as TodoPriority)
      ? (body.priority as TodoPriority)
      : "medium";

  if (title.length < 2) {
    return NextResponse.json({ error: "Task title required." }, { status: 400 });
  }

  await query(
    `INSERT INTO todo_items (user_id, title, bucket, priority) VALUES ($1, $2, $3, $4)`,
    [user.id, title, bucket, priority],
  );

  const snapshot = await getTodosSnapshot(user.id);
  return NextResponse.json({ items: snapshot.items }, { status: 201 });
}
