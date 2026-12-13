import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getWorkSnapshot } from "@/lib/work-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ notes: snapshot.notes });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as { title?: unknown; tag?: unknown; content?: unknown };
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const tag = typeof body.tag === "string" ? body.tag.trim() : "General";
  const content = typeof body.content === "string" ? body.content.trim() : "";

  if (title.length < 2 || content.length < 2) {
    return NextResponse.json({ error: "Title and content required." }, { status: 400 });
  }

  await query(
    `INSERT INTO work_notes (user_id, title, tag, content) VALUES ($1, $2, $3, $4)`,
    [user.id, title, tag, content],
  );

  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json({ notes: snapshot.notes }, { status: 201 });
}
