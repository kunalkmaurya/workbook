import type {
  TodoBucket,
  TodoItem,
  TodoPriority,
  TodoSortingTip,
  TodosSnapshot,
} from "@/components/todos/types";
import { query } from "./db";

export async function ensureUserTodosSeeded(userId: string): Promise<void> {
  const existing = await query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM todo_items WHERE user_id = $1`,
    [userId],
  );
  if (Number(existing.rows[0]?.count ?? "0") > 0) return;

  await query(
    `
      INSERT INTO todo_items (user_id, title, bucket, priority, done)
      VALUES
        ($1, 'Send electricity bill screenshot', 'today', 'high', false),
        ($1, 'Review May dining budget cap', 'today', 'medium', true),
        ($1, 'Buy groceries after gym', 'errands', 'medium', false),
        ($1, 'Drop off dry cleaning', 'errands', 'low', false),
        ($1, 'Replace kitchen water filter', 'home', 'medium', false),
        ($1, 'Organize desk cables', 'home', 'low', true),
        ($1, 'Follow up with bank support', 'waiting', 'high', false),
        ($1, 'Book dentist checkup', 'inbox', 'medium', false),
        ($1, 'Pick up pharmacy refill', 'inbox', 'high', false)
    `,
    [userId],
  );
}

function buildSortingTips(items: TodoItem[]): TodoSortingTip[] {
  const tips: TodoSortingTip[] = [];
  const openInbox = items.filter((i) => i.bucket === "inbox" && !i.done);
  const openErrands = items.filter((i) => i.bucket === "errands" && !i.done);
  const openWaiting = items.filter((i) => i.bucket === "waiting" && !i.done);

  if (openInbox.length > 0) {
    tips.push({
      id: "inbox-sort",
      tone: "warning",
      bucket: "Inbox",
      title: `${openInbox.length} uncategorized inbox items ready for sorting`,
      detail: "Use Auto-sort Inbox below to route errands, home chores, and follow-ups automatically.",
    });
  }

  if (openErrands.length > 0) {
    tips.push({
      id: "errands-batch",
      tone: "positive",
      bucket: "Errands",
      title: `Batch ${openErrands.length} outside errands after your 6:30 PM workout`,
      detail: "Grouping outside stops saves commute time and keeps your morning deep work uninterrupted.",
    });
  }

  if (openWaiting.length > 0) {
    tips.push({
      id: "waiting-nudge",
      tone: "info",
      bucket: "Waiting",
      title: `${openWaiting.length} pending follow-up awaiting response`,
      detail: `Check status on "${openWaiting[0].title}" before 5:00 PM.`,
    });
  }

  return tips;
}

export async function getTodosSnapshot(userId: string): Promise<TodosSnapshot> {
  await ensureUserTodosSeeded(userId);

  const res = await query<{
    id: string;
    title: string;
    bucket: TodoBucket;
    priority: TodoPriority;
    done: boolean;
    created_at: Date;
  }>(
    `SELECT id, title, bucket, priority, done, created_at
     FROM todo_items
     WHERE user_id = $1
     ORDER BY done ASC, created_at DESC`,
    [userId],
  );

  const items: TodoItem[] = res.rows.map((r) => ({
    id: r.id,
    title: r.title,
    bucket: r.bucket,
    priority: r.priority,
    done: r.done,
    createdAt: r.created_at.toISOString().slice(0, 10),
  }));

  const countOpen = (b: TodoBucket) =>
    items.filter((i) => i.bucket === b && !i.done).length;

  return {
    todayCount: countOpen("today"),
    inboxCount: countOpen("inbox"),
    errandsCount: countOpen("errands"),
    homeCount: countOpen("home"),
    waitingCount: countOpen("waiting"),
    items,
    sortingTips: buildSortingTips(items),
  };
}
