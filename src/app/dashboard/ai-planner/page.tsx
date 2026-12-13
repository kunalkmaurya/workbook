import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { dashboardViews } from "@/components/dashboard/data";

export default function AiPlannerPage() {
  const base = dashboardViews["All systems"];
  return (
    <DashboardContent
      view={{
        ...base,
        eyebrow: "AI Planner",
        title: "Automate your daily schedule across finance, gym, work, and todos.",
        cta: "Generate today's plan",
      }}
    />
  );
}
