import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getWorkSnapshot } from "@/lib/work-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ projects: snapshot.projects });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as { name?: unknown; priority?: unknown };
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const priority =
    body.priority === "high" || body.priority === "medium" || body.priority === "low"
      ? body.priority
      : "medium";

  if (name.length < 2) {
    return NextResponse.json({ error: "Project name required." }, { status: 400 });
  }

  await query(
    `INSERT INTO work_projects (user_id, name, status, priority) VALUES ($1, $2, 'active', $3)`,
    [user.id, name, priority],
  );

  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ projects: snapshot.projects }, { status: 201 });
}
