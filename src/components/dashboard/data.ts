import type { ChatThread, DashboardView, Workspace } from "./types";

export const workspaceRoutes: Record<Workspace, string> = {
  "All systems": "/dashboard",
  Finance: "/dashboard/finance",
  Gym: "/dashboard/gym",
  Work: "/dashboard/work",
  Todos: "/dashboard/todos",
};

export const dashboardViews: Record<Workspace, DashboardView> = {
  "All systems": {
    sidebarTitle: "Today",
    sidebarBrief:
      "Your day has one spending alert, one workout shift, and two work blocks worth protecting.",
    navItems: [
      { label: "Command", count: "12", href: "/dashboard", active: true },
      { label: "Finance", count: "$8.4k", href: "/dashboard/finance" },
      { label: "Gym", count: "5", href: "/dashboard/gym" },
      { label: "Work", count: "9", href: "/dashboard/work" },
      { label: "Todos", count: "24", href: "/dashboard/todos" },
      { label: "AI Planner", count: "New", href: "/dashboard/ai-planner" },
    ],
    eyebrow: "Command center",
    title: "Everything important, organized for the next decision.",
    cta: "Ask AI to plan today",
    cards: [
      { label: "Finance", title: "Review May budget", meta: "3 insights ready" },
      { label: "Gym", title: "Upper body session", meta: "6:30 PM suggested" },
      { label: "Work", title: "Protect launch block", meta: "10:00 AM - 12:00 PM" },
      { label: "Todos", title: "Clear admin queue", meta: "7 tasks grouped" },
    ],
    synthesis:
      "You can hit today's workout, stay under budget, and still ship the product update if the admin queue moves after 4 PM.",
    actions: [
      "Pay credit card before 5 PM",
      "Move leg day to Thursday",
      "Draft project update for team",
      "Buy groceries after workout",
    ],
  },
  Finance: {
    sidebarTitle: "Finance",
    sidebarBrief:
      "Dining is trending high, subscriptions need review, and savings can still stay on target this week.",
    navItems: [
      { label: "Overview", count: "$8.4k", href: "/dashboard/finance", active: true },
      { label: "Budgets", count: "6", href: "/dashboard/finance/budgets" },
      { label: "Transactions", count: "42", href: "/dashboard/finance/transactions" },
      { label: "Subscriptions", count: "9", href: "/dashboard/finance/subscriptions" },
      { label: "Savings goals", count: "3", href: "/dashboard/finance/savings" },
      { label: "AI insights", count: "5", href: "/dashboard/finance/insights" },
    ],
    eyebrow: "Finance dashboard",
    title: "Track spending, budgets, savings, and money decisions.",
    cta: "Ask AI to review money",
    cards: [
      { label: "Cashflow", title: "$8,420 available", meta: "After planned bills" },
      { label: "Budget", title: "Dining at 82%", meta: "$42 safe to spend today" },
      { label: "Savings", title: "$1,200 on track", meta: "May goal protected" },
      { label: "Bills", title: "2 due soon", meta: "Credit card and internet" },
    ],
    synthesis:
      "Keep dining under $42 today, cancel one unused subscription, and your savings goal remains on pace for the month.",
    actions: [
      "Review dining transactions",
      "Cancel unused design subscription",
      "Schedule credit card payment",
      "Move $150 to emergency fund",
    ],
  },
  Gym: {
    sidebarTitle: "Gym",
    sidebarBrief:
      "Recovery looks good, upper body is due today, and AI has adjusted legs around your work calendar.",
    navItems: [
      { label: "Plan", count: "5 day", href: "/dashboard/gym", active: true },
      { label: "Workouts", count: "18", href: "/dashboard/gym/workouts" },
      { label: "Nutrition", count: "2.1k", href: "/dashboard/gym/nutrition" },
      { label: "Recovery", count: "82%", href: "/dashboard/gym/recovery" },
      { label: "Progress", count: "+4", href: "/dashboard/gym/progress" },
      { label: "AI coach", count: "New", href: "/dashboard/gym/coach" },
    ],
    eyebrow: "Gym dashboard",
    title: "Manage training, recovery, nutrition, and progress.",
    cta: "Ask AI to tune workout",
    cards: [
      { label: "Today", title: "Upper body strength", meta: "6:30 PM recommended" },
      { label: "Recovery", title: "82% ready", meta: "Sleep and soreness look fine" },
      { label: "Nutrition", title: "145g protein target", meta: "58g remaining" },
      { label: "Progress", title: "+4 lifts improved", meta: "This month" },
    ],
    synthesis:
      "Train upper body today, keep intensity moderate, and shift leg day to Thursday to avoid clashing with tomorrow's work block.",
    actions: [
      "Start upper body session",
      "Log breakfast protein",
      "Add mobility after workout",
      "Move leg day to Thursday",
    ],
  },
  Work: {
    sidebarTitle: "Work",
    sidebarBrief:
      "Two priority blocks are available, one review is approaching, and admin work should wait until late afternoon.",
    navItems: [
      { label: "Focus plan", count: "2", href: "/dashboard/work", active: true },
      { label: "Projects", count: "4", href: "/dashboard/work/projects" },
      { label: "Meetings", count: "3", href: "/dashboard/work/meetings" },
      { label: "Deadlines", count: "6", href: "/dashboard/work/deadlines" },
      { label: "Notes", count: "14", href: "/dashboard/work/notes" },
      { label: "AI assistant", count: "Ready", href: "/dashboard/work/assistant" },
    ],
    eyebrow: "Work dashboard",
    title: "Protect deep work, meetings, deadlines, and project momentum.",
    cta: "Ask AI to plan work",
    cards: [
      { label: "Focus", title: "10 AM block protected", meta: "Launch work" },
      { label: "Meetings", title: "3 on calendar", meta: "One needs prep" },
      { label: "Projects", title: "Workbook dashboard", meta: "UI shell in progress" },
      { label: "Deadlines", title: "2 due this week", meta: "Both manageable" },
    ],
    synthesis:
      "Ship the dashboard shell before lunch, prepare the launch review notes, and batch messages after the deep work block.",
    actions: [
      "Prepare launch review notes",
      "Finish dashboard UI shell",
      "Reply to priority client thread",
      "Batch admin messages after 4 PM",
    ],
  },
  Todos: {
    sidebarTitle: "Todos",
    sidebarBrief:
      "Tasks are grouped by energy and context, with errands moved after the workout window.",
    navItems: [
      { label: "Today", count: "8", href: "/dashboard/todos", active: true },
      { label: "Inbox", count: "12", href: "/dashboard/todos/inbox" },
      { label: "Errands", count: "5", href: "/dashboard/todos/errands" },
      { label: "Home", count: "4", href: "/dashboard/todos/home" },
      { label: "Waiting", count: "3", href: "/dashboard/todos/waiting" },
      { label: "AI sorting", count: "On", href: "/dashboard/todos/sorting" },
    ],
    eyebrow: "Todo dashboard",
    title: "Organize tasks, errands, reminders, and follow-ups.",
    cta: "Ask AI to sort tasks",
    cards: [
      { label: "Today", title: "8 tasks planned", meta: "Grouped by context" },
      { label: "Inbox", title: "12 uncategorized", meta: "Ready for AI sorting" },
      { label: "Errands", title: "5 outside tasks", meta: "Best after 7 PM" },
      { label: "Waiting", title: "3 follow-ups", meta: "Two need reminders" },
    ],
    synthesis:
      "Clear two quick admin tasks now, keep errands for after the gym, and let AI group the remaining inbox by context.",
    actions: [
      "Send electricity bill screenshot",
      "Buy groceries after workout",
      "Call bank support",
      "Sort inbox tasks with AI",
    ],
  },
};

export const profileMenuItems = [
  { label: "Manage profile", detail: "Name, photo, timezone" },
  { label: "Account settings", detail: "Security and preferences" },
  { label: "AI memory", detail: "Personal context controls" },
  { label: "Billing", detail: "Plan and invoices" },
];

export const notifications = [
  { area: "Finance", title: "Dining budget is close to limit", time: "8 min ago", unread: true },
  { area: "Gym", title: "AI moved leg day to Thursday", time: "22 min ago", unread: true },
  { area: "Work", title: "Launch review starts in 45 minutes", time: "1 hr ago", unread: false },
  { area: "Todos", title: "7 admin tasks were grouped for later", time: "Today", unread: false },
];

export const aiQuickPrompts = [
  "Plan my day",
  "Review my budget",
  "Adjust workout",
  "Sort todos",
];

export const workspaceAiChats: ChatThread[] = [
  {
    id: "today-plan",
    title: "Today plan",
    meta: "Active",
    messages: [
      { author: "ai", text: "Hi! I can help manage finance, gym, work, and todos from this dashboard." },
      { author: "user", text: "What should I focus on first today?" },
      { author: "ai", text: "Start with the launch work block, keep dining spend under $42, then move errands after your workout." },
    ],
  },
  {
    id: "task-cleanup",
    title: "Task cleanup",
    meta: "Today",
    messages: [
      { author: "user", text: "Group my small tasks." },
      { author: "ai", text: "I grouped them into admin, errands, follow-ups, and work cleanup so you can batch them later." },
    ],
  },
];

export const commonAiChats: ChatThread[] = [
  {
    id: "today-balance",
    title: "Balance work and gym",
    meta: "Today",
    messages: [
      { author: "ai", text: "I am Common AI. Ask me anything across finance, gym, work, todos, or your account." },
      { author: "user", text: "Can you help me balance work and gym today?" },
      { author: "ai", text: "Yes. I would protect your work block first, move errands later, and keep the workout short but focused." },
    ],
  },
  {
    id: "weekly-plan",
    title: "Weekly planning",
    meta: "Yesterday",
    messages: [
      { author: "user", text: "Create a simple plan for this week." },
      { author: "ai", text: "Start with two deep work blocks, three gym sessions, one finance review, and a Friday task cleanup." },
    ],
  },
];

export const gymStats = [
  { label: "Weekly plan", value: "5 day", detail: "Upper body today" },
  { label: "Recovery", value: "82%", detail: "Ready for moderate load" },
  { label: "Protein", value: "87g", detail: "58g remaining" },
  { label: "Progress", value: "+4", detail: "Lifts improved this month" },
];

export const gymExercises = [
  { name: "Bench press", sets: "4 x 6", load: "72.5 kg", done: true },
  { name: "Incline dumbbell press", sets: "3 x 10", load: "24 kg", done: false },
  { name: "Lat pulldown", sets: "4 x 8", load: "61 kg", done: false },
  { name: "Cable row", sets: "3 x 12", load: "48 kg", done: false },
  { name: "Lateral raise", sets: "3 x 15", load: "8 kg", done: false },
];

export const gymWeek = [
  ["Mon", "Upper strength", "Today"],
  ["Tue", "Mobility", "Light"],
  ["Wed", "Push volume", "Planned"],
  ["Thu", "Leg day", "Moved"],
  ["Fri", "Pull strength", "Planned"],
];
