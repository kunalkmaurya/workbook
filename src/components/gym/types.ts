export type GymWorkoutItem = {
  id: string;
  exerciseName: string;
  muscleGroup: string;
  setsReps: string;
  loadKg: number;
  dayLabel: string;
  done: boolean;
};

export type GymNutritionItem = {
  id: string;
  mealName: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  loggedOn: string;
};

export type GymRecoveryItem = {
  id: string;
  sleepHours: number;
  soreness: number;
  readinessPct: number;
  notes: string;
  loggedOn: string;
};

export type GymProgressItem = {
  id: string;
  exerciseName: string;
  currentKg: number;
  targetKg: number;
  reps: number;
};

export type GymCoachTip = {
  id: string;
  tone: "info" | "warning" | "positive";
  topic: string;
  title: string;
  detail: string;
};

export type GymSnapshot = {
  completedWorkouts: number;
  totalWorkouts: number;
  latestReadinessPct: number;
  todayCalories: number;
  todayProteinG: number;
  proteinTargetG: number;
  workouts: GymWorkoutItem[];
  nutritionLogs: GymNutritionItem[];
  recoveryLogs: GymRecoveryItem[];
  progressPrs: GymProgressItem[];
  coachTips: GymCoachTip[];
};
