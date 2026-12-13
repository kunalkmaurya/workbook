import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { dashboardViews } from "@/components/dashboard/data";

export default function DashboardPage() {
  return <DashboardContent view={dashboardViews["All systems"]} />;
}
