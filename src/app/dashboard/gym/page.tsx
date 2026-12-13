import { GymOverview } from "@/components/gym/gym-overview";
import { requireAuth } from "@/lib/auth";
import { getGymSnapshot } from "@/lib/gym-db";

export default async function GymPage() {
  const user = await requireAuth();
  const snapshot = await getGymSnapshot(user.id);
  return <GymOverview snapshot={snapshot} />;
}
