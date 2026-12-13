import { notFound } from "next/navigation";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { dashboardViews } from "@/components/dashboard/data";
import type { Workspace } from "@/components/dashboard/types";
import { BudgetsView } from "@/components/finance/budgets-view";
import { InsightsView } from "@/components/finance/insights-view";
import { SavingsView } from "@/components/finance/savings-view";
import { SubscriptionsView } from "@/components/finance/subscriptions-view";
import { TransactionsView } from "@/components/finance/transactions-view";
import { CoachView } from "@/components/gym/coach-view";
import { NutritionView } from "@/components/gym/nutrition-view";
import { ProgressView } from "@/components/gym/progress-view";
import { RecoveryView } from "@/components/gym/recovery-view";
import { WorkoutsView } from "@/components/gym/workouts-view";
import { TodosBucketView } from "@/components/todos/todos-bucket-view";
import { TodosSortingView } from "@/components/todos/todos-sorting-view";
import { AssistantView } from "@/components/work/assistant-view";
import { DeadlinesView } from "@/components/work/deadlines-view";
import { MeetingsView } from "@/components/work/meetings-view";
import { NotesView } from "@/components/work/notes-view";
import { ProjectsView } from "@/components/work/projects-view";
import { requireAuth } from "@/lib/auth";
import { getFinanceSnapshot } from "@/lib/finance-db";
import { getGymSnapshot } from "@/lib/gym-db";
import { getTodosSnapshot } from "@/lib/todos-db";
import { getWorkSnapshot } from "@/lib/work-db";

const slugToWorkspace: Record<string, Workspace> = {
  finance: "Finance",
  gym: "Gym",
  work: "Work",
  todos: "Todos",
};

export default async function WorkspaceSectionPage({
  params,
}: {
  params: Promise<{ workspace: string; section: string }>;
}) {
  const { workspace, section } = await params;
  const resolved = slugToWorkspace[workspace];
  if (!resolved) notFound();

  const baseView = dashboardViews[resolved];
  const matchedNav = baseView.navItems.find((item) =>
    item.href.endsWith(`/${section}`),
  );
  if (!matchedNav) notFound();

  if (workspace === "finance") {
    const user = await requireAuth();
    const snapshot = await getFinanceSnapshot(user.id);
    if (section === "budgets") return <BudgetsView initialBudgets={snapshot.budgets} />;
    if (section === "transactions") return <TransactionsView initialTransactions={snapshot.transactions} />;
    if (section === "subscriptions") return <SubscriptionsView initialSubscriptions={snapshot.subscriptions} />;
    if (section === "savings") return <SavingsView initialGoals={snapshot.savingsGoals} />;
    if (section === "insights") return <InsightsView snapshot={snapshot} />;
  }

  if (workspace === "gym") {
    const user = await requireAuth();
    const snapshot = await getGymSnapshot(user.id);
    if (section === "workouts") return <WorkoutsView initialWorkouts={snapshot.workouts} />;
    if (section === "nutrition") {
      return <NutritionView initialLogs={snapshot.nutritionLogs} proteinTargetG={snapshot.proteinTargetG} />;
    }
    if (section === "recovery") return <RecoveryView initialLogs={snapshot.recoveryLogs} />;
    if (section === "progress") return <ProgressView initialPrs={snapshot.progressPrs} />;
    if (section === "coach") return <CoachView snapshot={snapshot} />;
  }

  if (workspace === "work") {
    const user = await requireAuth();
    const snapshot = await getWorkSnapshot(user.id);
    if (section === "projects") return <ProjectsView initialProjects={snapshot.projects} />;
    if (section === "meetings") return <MeetingsView initialMeetings={snapshot.meetings} />;
    if (section === "deadlines") return <DeadlinesView initialDeadlines={snapshot.deadlines} />;
    if (section === "notes") return <NotesView initialNotes={snapshot.notes} />;
    if (section === "assistant") return <AssistantView snapshot={snapshot} />;
  }

  if (workspace === "todos") {
    const user = await requireAuth();
    const snapshot = await getTodosSnapshot(user.id);
    if (section === "inbox") return <TodosBucketView bucket="inbox" heading="Inbox" initialItems={snapshot.items} />;
    if (section === "errands") return <TodosBucketView bucket="errands" heading="Errands" initialItems={snapshot.items} />;
    if (section === "home") return <TodosBucketView bucket="home" heading="Home" initialItems={snapshot.items} />;
    if (section === "waiting") return <TodosBucketView bucket="waiting" heading="Waiting" initialItems={snapshot.items} />;
    if (section === "sorting") return <TodosSortingView initialSnapshot={snapshot} />;
  }

  return (
    <DashboardContent
      view={{
        ...baseView,
        eyebrow: `${resolved} • ${matchedNav.label}`,
        title: `${matchedNav.label} — ${baseView.title}`,
      }}
    />
  );
}
