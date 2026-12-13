import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getGymSnapshot } from "@/lib/gym-db";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = (await request.json()) as { deltaKg?: unknown };
  const deltaKg = Number(body.deltaKg);
  if (!Number.isFinite(deltaKg)) {
    return NextResponse.json({ error: "Valid deltaKg required." }, { status: 400 });
  }

  const res = await query(
    `
      UPDATE gym_progress_prs
      SET current_kg = GREATEST(0, current_kg + $1), updated_at = NOW()
      WHERE id = $2 AND user_id = $3
      RETURNING id
    `,
    [deltaKg, id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "PR entry not found." }, { status: 404 });
  }

  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ progressPrs: snapshot.progressPrs });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const res = await query(
    "DELETE FROM gym_progress_prs WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, user.id],
  );
  if (res.rows.length === 0) {
    return NextResponse.json({ error: "PR entry not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
