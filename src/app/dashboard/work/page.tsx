import { WorkOverview } from "@/components/work/work-overview";
import { requireAuth } from "@/lib/auth";
import { getWorkSnapshot } from "@/lib/work-db";

export default async function WorkPage() {
  const user = await requireAuth();
  const snapshot = await getWorkSnapshot(user.id);
  return <WorkOverview snapshot={snapshot} />;
}
