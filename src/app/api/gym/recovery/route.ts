import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getGymSnapshot } from "@/lib/gym-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ recoveryLogs: snapshot.recoveryLogs });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    sleepHours?: unknown;
    soreness?: unknown;
    readinessPct?: unknown;
    notes?: unknown;
  };

  const sleepHours = Number(body.sleepHours);
  const soreness = Math.round(Number(body.soreness));
  const readinessPct = Math.round(Number(body.readinessPct));
  const notes = typeof body.notes === "string" ? body.notes.trim() : "";

  if (
    !Number.isFinite(sleepHours) ||
    sleepHours < 0 ||
    sleepHours > 24 ||
    !Number.isFinite(soreness) ||
    soreness < 1 ||
    soreness > 10 ||
    !Number.isFinite(readinessPct) ||
    readinessPct < 0 ||
    readinessPct > 100
  ) {
    return NextResponse.json({ error: "Valid recovery metrics required." }, { status: 400 });
  }

  await query(
    `
      INSERT INTO gym_recovery_logs (user_id, sleep_hours, soreness, readiness_pct, notes)
      VALUES ($1, $2, $3, $4, $5)
    `,
    [user.id, sleepHours, soreness, readinessPct, notes],
  );

  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ recoveryLogs: snapshot.recoveryLogs }, { status: 201 });
}
