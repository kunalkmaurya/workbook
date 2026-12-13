import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getWorkSnapshot } from "@/lib/work-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getWorkSnapshot(user.id);
  return NextResponse.json(snapshot);
}
