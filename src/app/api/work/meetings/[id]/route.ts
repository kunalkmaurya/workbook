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
  const body = (await request.json()) as { prepDone?: unknown };
  if (typeof body.prepDone !== "boolean") {
    return NextResponse.json({ error: "Boolean prepDone required." }, { status: 400 });
  }

  const res = await query(
    "UPDATE work_meetings SET prep_done = $1 WHERE id = $2 AND user_id = $3 RETURNING id",
    [body.prepDone, id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Meeting not found." }, { status: 404 });
  }

  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ meetings: snapshot.meetings });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const res = await query(
    "DELETE FROM work_meetings WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Meeting not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
