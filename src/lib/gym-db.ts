import type {
  GymCoachTip,
  GymNutritionItem,
  GymProgressItem,
  GymRecoveryItem,
  GymSnapshot,
  GymWorkoutItem,
} from "@/components/gym/types";
import { query } from "./db";

const PROTEIN_TARGET_G = 145;

export async function ensureUserGymSeeded(userId: string): Promise<void> {
  const existing = await query<{ count: string }>(
    `
      SELECT (
        (SELECT COUNT(*) FROM gym_workouts WHERE user_id = $1) +
        (SELECT COUNT(*) FROM gym_nutrition_logs WHERE user_id = $1) +
        (SELECT COUNT(*) FROM gym_recovery_logs WHERE user_id = $1) +
        (SELECT COUNT(*) FROM gym_progress_prs WHERE user_id = $1)
      )::text AS count
    `,
    [userId],
  );

  if (Number(existing.rows[0]?.count ?? "0") > 0) return;

  await query(
    `
      INSERT INTO gym_workouts (user_id, exercise_name, muscle_group, sets_reps, load_kg, day_label, done)
      VALUES
        ($1, 'Bench Press', 'Chest', '4 x 6', 72.5, 'Mon • Upper', true),
        ($1, 'Incline Dumbbell Press', 'Chest', '3 x 10', 24.0, 'Mon • Upper', false),
        ($1, 'Lat Pulldown', 'Back', '4 x 8', 61.0, 'Mon • Upper', false),
        ($1, 'Cable Row', 'Back', '3 x 12', 48.0, 'Wed • Pull', false),
        ($1, 'Back Squat', 'Legs', '4 x 6', 95.0, 'Thu • Legs', false)
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO gym_nutrition_logs (user_id, meal_name, calories, protein_g, carbs_g, fat_g, logged_on)
      VALUES
        ($1, 'Greek Yogurt & Whey Bowl', 420, 44, 38, 9, CURRENT_DATE),
        ($1, 'Grilled Chicken Rice Bowl', 680, 52, 74, 16, CURRENT_DATE),
        ($1, 'Salmon & Sweet Potato', 610, 41, 48, 22, CURRENT_DATE - INTERVAL '1 day')
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO gym_recovery_logs (user_id, sleep_hours, soreness, readiness_pct, notes, logged_on)
      VALUES
        ($1, 7.6, 3, 84, 'Good sleep quality, ready for moderate upper body load.', CURRENT_DATE),
        ($1, 6.8, 5, 74, 'Slight lower-back tightness after deadlifts.', CURRENT_DATE - INTERVAL '1 day')
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO gym_progress_prs (user_id, exercise_name, current_kg, target_kg, reps)
      VALUES
        ($1, 'Bench Press', 72.5, 85.0, 6),
        ($1, 'Back Squat', 95.0, 115.0, 6),
        ($1, 'Barbell Row', 65.0, 80.0, 8),
        ($1, 'Overhead Press', 47.5, 55.0, 6)
    `,
    [userId],
  );
}

function buildCoachTips(
  workouts: GymWorkoutItem[],
  todayProteinG: number,
  latestReadinessPct: number,
  prs: GymProgressItem[],
): GymCoachTip[] {
  const tips: GymCoachTip[] = [];
  const remainingProtein = Math.max(0, PROTEIN_TARGET_G - todayProteinG);

  if (latestReadinessPct >= 80) {
    tips.push({
      id: "readiness-high",
      tone: "positive",
      topic: "Recovery",
      title: `Readiness is ${latestReadinessPct}% — cleared for progressive overload`,
      detail: "Your sleep and soreness metrics support adding +2.5 kg to your primary compound lift today.",
    });
  } else {
    tips.push({
      id: "readiness-mod",
      tone: "warning",
      topic: "Recovery",
      title: `Readiness at ${latestReadinessPct}% — keep RPE moderate`,
      detail: "Cap top sets at RPE 7-8 and prioritize 15 minutes of mobility after training.",
    });
  }

  if (remainingProtein > 0) {
    tips.push({
      id: "protein-gap",
      tone: "info",
      topic: "Nutrition",
      title: `${remainingProtein}g protein remaining toward ${PROTEIN_TARGET_G}g target`,
      detail: "Add a post-workout shake or lean dinner portion to hit today's recovery target.",
    });
  }

  const queued = workouts.filter((w) => !w.done);
  if (queued.length > 0 && prs.length > 0) {
    tips.push({
      id: "next-lift",
      tone: "info",
      topic: "Programming",
      title: `${queued.length} exercises queued • Closest PR: ${prs[0].exerciseName}`,
      detail: `Currently at ${prs[0].currentKg} kg toward your ${prs[0].targetKg} kg goal.`,
    });
  }

  return tips;
}

export async function getGymSnapshot(userId: string): Promise<GymSnapshot> {
  await ensureUserGymSeeded(userId);

  const [wRes, nRes, rRes, pRes] = await Promise.all([
    query<{
      id: string;
      exercise_name: string;
      muscle_group: string;
      sets_reps: string;
      load_kg: string;
      day_label: string;
      done: boolean;
    }>(
      `SELECT id, exercise_name, muscle_group, sets_reps, load_kg::text, day_label, done
       FROM gym_workouts WHERE user_id = $1 ORDER BY created_at ASC`,
      [userId],
    ),
    query<{
      id: string;
      meal_name: string;
      calories: number;
      protein_g: number;
      carbs_g: number;
      fat_g: number;
      logged_on: Date;
    }>(
      `SELECT id, meal_name, calories, protein_g, carbs_g, fat_g, logged_on
       FROM gym_nutrition_logs WHERE user_id = $1 ORDER BY logged_on DESC, created_at DESC`,
      [userId],
    ),
    query<{
      id: string;
      sleep_hours: string;
      soreness: number;
      readiness_pct: number;
      notes: string;
      logged_on: Date;
    }>(
      `SELECT id, sleep_hours::text, soreness, readiness_pct, notes, logged_on
       FROM gym_recovery_logs WHERE user_id = $1 ORDER BY logged_on DESC, created_at DESC`,
      [userId],
    ),
    query<{
      id: string;
      exercise_name: string;
      current_kg: string;
      target_kg: string;
      reps: number;
    }>(
      `SELECT id, exercise_name, current_kg::text, target_kg::text, reps
       FROM gym_progress_prs WHERE user_id = $1 ORDER BY updated_at DESC`,
      [userId],
    ),
  ]);

  const workouts: GymWorkoutItem[] = wRes.rows.map((r) => ({
    id: r.id,
    exerciseName: r.exercise_name,
    muscleGroup: r.muscle_group,
    setsReps: r.sets_reps,
    loadKg: Number(r.load_kg),
    dayLabel: r.day_label,
    done: r.done,
  }));

  const nutritionLogs: GymNutritionItem[] = nRes.rows.map((r) => ({
    id: r.id,
    mealName: r.meal_name,
    calories: r.calories,
    proteinG: r.protein_g,
    carbsG: r.carbs_g,
    fatG: r.fat_g,
    loggedOn: r.logged_on.toISOString().slice(0, 10),
  }));

  const recoveryLogs: GymRecoveryItem[] = rRes.rows.map((r) => ({
    id: r.id,
    sleepHours: Number(r.sleep_hours),
    soreness: r.soreness,
    readinessPct: r.readiness_pct,
    notes: r.notes,
    loggedOn: r.logged_on.toISOString().slice(0, 10),
  }));

  const progressPrs: GymProgressItem[] = pRes.rows.map((r) => ({
    id: r.id,
    exerciseName: r.exercise_name,
    currentKg: Number(r.current_kg),
    targetKg: Number(r.target_kg),
    reps: r.reps,
  }));

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayMeals = nutritionLogs.filter((m) => m.loggedOn === todayStr);
  const todayCalories = todayMeals.reduce((s, m) => s + m.calories, 0);
  const todayProteinG = todayMeals.reduce((s, m) => s + m.proteinG, 0);
  const latestReadinessPct = recoveryLogs[0]?.readinessPct ?? 80;
  const completedWorkouts = workouts.filter((w) => w.done).length;

  return {
    completedWorkouts,
    totalWorkouts: workouts.length,
    latestReadinessPct,
    todayCalories,
    todayProteinG,
    proteinTargetG: PROTEIN_TARGET_G,
    workouts,
    nutritionLogs,
    recoveryLogs,
    progressPrs,
    coachTips: buildCoachTips(workouts, todayProteinG, latestReadinessPct, progressPrs),
  };
}
