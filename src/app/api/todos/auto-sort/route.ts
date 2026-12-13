import { NextResponse } from "next/server";
import type { TodoBucket } from "@/components/todos/types";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getTodosSnapshot } from "@/lib/todos-db";

function classifyTask(title: string): TodoBucket {
  const lower = title.toLowerCase();
  if (/buy|pick up|pharmacy|grocer|store|drop off|errand/.test(lower)) return "errands";
  if (/clean|wash|repair|kitchen|home|desk|filter|laundry/.test(lower)) return "home";
  if (/wait|follow up|reply|bank|support|approval|confirm/.test(lower)) return "waiting";
  return "today";
}

export async function POST() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const inboxRes = await query<{ id: string; title: string }>(
    "SELECT id, title FROM todo_items WHERE user_id = $1 AND bucket = 'inbox' AND done = FALSE",
    [user.id],
  );

  for (const row of inboxRes.rows) {
    const nextBucket = classifyTask(row.title);
    await query("UPDATE todo_items SET bucket = $1 WHERE id = $2 AND user_id = $3", [
      nextBucket,
      row.id,
      user.id,
    ]);
  }

  const snapshot = await getTodosSnapshot(user.id);
  return NextResponse.json({ sortedCount: inboxRes.rows.length, snapshot });
}
