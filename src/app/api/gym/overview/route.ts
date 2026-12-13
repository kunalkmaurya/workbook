import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getGymSnapshot } from "@/lib/gym-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json(snapshot);
}
