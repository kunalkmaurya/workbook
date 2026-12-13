import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getGymSnapshot } from "@/lib/gym-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ progressPrs: snapshot.progressPrs });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    exerciseName?: unknown;
    currentKg?: unknown;
    targetKg?: unknown;
    reps?: unknown;
  };

  const exerciseName = typeof body.exerciseName === "string" ? body.exerciseName.trim() : "";
  const currentKg = Number(body.currentKg);
  const targetKg = Number(body.targetKg);
  const reps = Math.round(Number(body.reps ?? 5));

  if (
    exerciseName.length < 2 ||
    !Number.isFinite(currentKg) ||
    currentKg < 0 ||
    !Number.isFinite(targetKg) ||
    targetKg <= 0 ||
    reps < 1
  ) {
    return NextResponse.json({ error: "Valid lift PR details required." }, { status: 400 });
  }

  await query(
    `
      INSERT INTO gym_progress_prs (user_id, exercise_name, current_kg, target_kg, reps)
      VALUES ($1, $2, $3, $4, $5)
    `,
    [user.id, exerciseName, currentKg, targetKg, reps],
  );

  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ progressPrs: snapshot.progressPrs }, { status: 201 });
}
