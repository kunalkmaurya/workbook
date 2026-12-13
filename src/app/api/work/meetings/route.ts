import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getWorkSnapshot } from "@/lib/work-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ meetings: snapshot.meetings });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    title?: unknown;
    timeSlot?: unknown;
    attendees?: unknown;
  };
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const timeSlot = typeof body.timeSlot === "string" ? body.timeSlot.trim() : "";
  const attendees = typeof body.attendees === "string" ? body.attendees.trim() : "";

  if (title.length < 2 || timeSlot.length < 2) {
    return NextResponse.json({ error: "Title and time slot required." }, { status: 400 });
  }

  await query(
    `INSERT INTO work_meetings (user_id, title, time_slot, attendees) VALUES ($1, $2, $3, $4)`,
    [user.id, title, timeSlot, attendees],
  );

  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ meetings: snapshot.meetings }, { status: 201 });
}
