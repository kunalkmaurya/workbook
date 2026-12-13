import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getGymSnapshot } from "@/lib/gym-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ workouts: snapshot.workouts });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    exerciseName?: unknown;
    muscleGroup?: unknown;
    setsReps?: unknown;
    loadKg?: unknown;
    dayLabel?: unknown;
  };

  const exerciseName = typeof body.exerciseName === "string" ? body.exerciseName.trim() : "";
  const muscleGroup = typeof body.muscleGroup === "string" ? body.muscleGroup.trim() : "General";
  const setsReps = typeof body.setsReps === "string" ? body.setsReps.trim() : "3 x 10";
  const loadKg = Number(body.loadKg ?? 0);
  const dayLabel = typeof body.dayLabel === "string" ? body.dayLabel.trim() : "Today";

  if (exerciseName.length < 2 || !Number.isFinite(loadKg) || loadKg < 0) {
    return NextResponse.json({ error: "Valid exercise details required." }, { status: 400 });
  }

  await query(
    `
      INSERT INTO gym_workouts (user_id, exercise_name, muscle_group, sets_reps, load_kg, day_label)
      VALUES ($1, $2, $3, $4, $5, $6)
    `,
    [user.id, exerciseName, muscleGroup, setsReps, loadKg, dayLabel],
  );

  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ workouts: snapshot.workouts }, { status: 201 });
}
