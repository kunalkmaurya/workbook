import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getWorkSnapshot } from "@/lib/work-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ deadlines: snapshot.deadlines });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    title?: unknown;
    projectName?: unknown;
    dueDate?: unknown;
  };
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const projectName = typeof body.projectName === "string" ? body.projectName.trim() : "General";
  const dueDate =
    typeof body.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)
      ? body.dueDate
      : new Date().toISOString().slice(0, 10);

  if (title.length < 2) {
    return NextResponse.json({ error: "Deadline title required." }, { status: 400 });
  }

  await query(
    `INSERT INTO work_deadlines (user_id, title, project_name, due_date) VALUES ($1, $2, $3, $4)`,
    [user.id, title, projectName, dueDate],
  );

  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ deadlines: snapshot.deadlines }, { status: 201 });
}
