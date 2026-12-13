import { FinanceOverview } from "@/components/finance/finance-overview";
import { requireAuth } from "@/lib/auth";
import { getFinanceSnapshot } from "@/lib/finance-db";

export default async function FinancePage() {
  const user = await requireAuth();
  const snapshot = await getFinanceSnapshot(user.id);
  return <FinanceOverview snapshot={snapshot} />;
}
