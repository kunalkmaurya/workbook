import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";
import { getGymSnapshot } from "@/lib/gym-db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ nutritionLogs: snapshot.nutritionLogs });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    mealName?: unknown;
    calories?: unknown;
    proteinG?: unknown;
    carbsG?: unknown;
    fatG?: unknown;
  };

  const mealName = typeof body.mealName === "string" ? body.mealName.trim() : "";
  const calories = Math.round(Number(body.calories));
  const proteinG = Math.round(Number(body.proteinG));
  const carbsG = Math.round(Number(body.carbsG ?? 0));
  const fatG = Math.round(Number(body.fatG ?? 0));

  if (
    mealName.length < 2 ||
    !Number.isFinite(calories) ||
    calories < 0 ||
    !Number.isFinite(proteinG) ||
    proteinG < 0
  ) {
    return NextResponse.json({ error: "Valid meal details required." }, { status: 400 });
  }

  await query(
    `
      INSERT INTO gym_nutrition_logs (user_id, meal_name, calories, protein_g, carbs_g, fat_g)
      VALUES ($1, $2, $3, $4, $5, $6)
    `,
    [user.id, mealName, calories, proteinG, Math.max(0, carbsG), Math.max(0, fatG)],
  );

  const snapshot = await getGymSnapshot(user.id);
  return NextResponse.json({ nutritionLogs: snapshot.nutritionLogs }, { status: 201 });
}
