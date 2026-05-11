"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const workspaces = ["All systems", "Finance", "Gym", "Work", "Todos"] as const;

type Workspace = (typeof workspaces)[number];
type MainPanel = "dashboard" | "profile";
type NavItem = { label: string; count: string; active?: boolean };

type DashboardView = {
  sidebarTitle: string;
  sidebarBrief: string;
  navItems: NavItem[];
  eyebrow: string;
  title: string;
  cta: string;
  cards: Array<{ label: string; title: string; meta: string }>;
  synthesis: string;
  actions: string[];
};

const dashboardViews: Record<Workspace, DashboardView> = {
  "All systems": {
    sidebarTitle: "Today",
    sidebarBrief:
      "Your day has one spending alert, one workout shift, and two work blocks worth protecting.",
    navItems: [
      { label: "Command", count: "12", active: true },
      { label: "Finance", count: "$8.4k" },
      { label: "Gym", count: "5" },
      { label: "Work", count: "9" },
      { label: "Todos", count: "24" },
      { label: "AI Planner", count: "New" },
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
      { label: "Overview", count: "$8.4k", active: true },
      { label: "Budgets", count: "6" },
      { label: "Transactions", count: "42" },
      { label: "Subscriptions", count: "9" },
      { label: "Savings goals", count: "3" },
      { label: "AI insights", count: "5" },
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
      { label: "Plan", count: "5 day", active: true },
      { label: "Workouts", count: "18" },
      { label: "Nutrition", count: "2.1k" },
      { label: "Recovery", count: "82%" },
      { label: "Progress", count: "+4" },
      { label: "AI coach", count: "New" },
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
      { label: "Focus plan", count: "2", active: true },
      { label: "Projects", count: "4" },
      { label: "Meetings", count: "3" },
      { label: "Deadlines", count: "6" },
      { label: "Notes", count: "14" },
      { label: "AI assistant", count: "Ready" },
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
      { label: "Today", count: "8", active: true },
      { label: "Inbox", count: "12" },
      { label: "Errands", count: "5" },
      { label: "Home", count: "4" },
      { label: "Waiting", count: "3" },
      { label: "AI sorting", count: "On" },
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

const profileMenuItems = [
  { label: "Manage profile", detail: "Name, photo, timezone" },
  { label: "Account settings", detail: "Security and preferences" },
  { label: "AI memory", detail: "Personal context controls" },
  { label: "Billing", detail: "Plan and invoices" },
];

const notifications = [
  {
    area: "Finance",
    title: "Dining budget is close to limit",
    time: "8 min ago",
    unread: true,
  },
  {
    area: "Gym",
    title: "AI moved leg day to Thursday",
    time: "22 min ago",
    unread: true,
  },
  {
    area: "Work",
    title: "Launch review starts in 45 minutes",
    time: "1 hr ago",
    unread: false,
  },
  {
    area: "Todos",
    title: "7 admin tasks were grouped for later",
    time: "Today",
    unread: false,
  },
];

const aiQuickPrompts = [
  "Plan my day",
  "Review my budget",
  "Adjust workout",
  "Sort todos",
];

const workspaceAiChats = [
  {
    id: "today-plan",
    title: "Today plan",
    meta: "Active",
    messages: [
      {
        author: "ai",
        text: "Hi Kunal. I can help manage finance, gym, work, and todos from this dashboard.",
      },
      {
        author: "user",
        text: "What should I focus on first today?",
      },
      {
        author: "ai",
        text: "Start with the launch work block, keep dining spend under $42, then move errands after your workout.",
      },
    ],
  },
  {
    id: "task-cleanup",
    title: "Task cleanup",
    meta: "Today",
    messages: [
      {
        author: "user",
        text: "Group my small tasks.",
      },
      {
        author: "ai",
        text: "I grouped them into admin, errands, follow-ups, and work cleanup so you can batch them later.",
      },
    ],
  },
  {
    id: "focus-block",
    title: "Focus block",
    meta: "May 10",
    messages: [
      {
        author: "user",
        text: "Protect my most important work today.",
      },
      {
        author: "ai",
        text: "Your 10 AM to 12 PM block is the strongest focus window. I would keep notifications low until lunch.",
      },
    ],
  },
];

const commonAiChats = [
  {
    id: "today-balance",
    title: "Balance work and gym",
    meta: "Today",
    messages: [
      {
        author: "ai",
        text: "I am Common AI. Ask me anything across finance, gym, work, todos, or your account.",
      },
      {
        author: "user",
        text: "Can you help me balance work and gym today?",
      },
      {
        author: "ai",
        text: "Yes. I would protect your work block first, move errands later, and keep the workout short but focused.",
      },
    ],
  },
  {
    id: "weekly-plan",
    title: "Weekly planning",
    meta: "Yesterday",
    messages: [
      {
        author: "user",
        text: "Create a simple plan for this week.",
      },
      {
        author: "ai",
        text: "Start with two deep work blocks, three gym sessions, one finance review, and a Friday task cleanup.",
      },
    ],
  },
  {
    id: "budget-review",
    title: "Budget review",
    meta: "May 9",
    messages: [
      {
        author: "user",
        text: "Where am I overspending?",
      },
      {
        author: "ai",
        text: "Dining and small subscriptions are the main leaks. Cap dining today and review recurring tools.",
      },
    ],
  },
];

const gymStats = [
  { label: "Weekly plan", value: "5 day", detail: "Upper body today" },
  { label: "Recovery", value: "82%", detail: "Ready for moderate load" },
  { label: "Protein", value: "87g", detail: "58g remaining" },
  { label: "Progress", value: "+4", detail: "Lifts improved this month" },
];

const gymExercises = [
  { name: "Bench press", sets: "4 x 6", load: "72.5 kg", done: true },
  { name: "Incline dumbbell press", sets: "3 x 10", load: "24 kg", done: false },
  { name: "Lat pulldown", sets: "4 x 8", load: "61 kg", done: false },
  { name: "Cable row", sets: "3 x 12", load: "48 kg", done: false },
  { name: "Lateral raise", sets: "3 x 15", load: "8 kg", done: false },
];

const gymWeek = [
  ["Mon", "Upper strength", "Today"],
  ["Tue", "Mobility", "Light"],
  ["Wed", "Push volume", "Planned"],
  ["Thu", "Leg day", "Moved"],
  ["Fri", "Pull strength", "Planned"],
];

function BellIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </svg>
  );
}

function SidebarToggleIcon({ isCollapsed }: { isCollapsed: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`size-4 transition ${isCollapsed ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label="Workbook AI home"
    >
      <span className="grid size-10 place-items-center rounded-xl bg-black text-sm font-semibold text-white">
        W
      </span>
      <span className="hidden text-sm font-semibold uppercase tracking-[0.26em] text-black sm:inline">
        Workbook
      </span>
    </Link>
  );
}

function WorkspaceSelect({
  selectedWorkspace,
  onWorkspaceChange,
}: {
  selectedWorkspace: Workspace;
  onWorkspaceChange: (workspace: Workspace) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`flex h-11 min-w-40 items-center justify-between gap-4 rounded-xl border bg-white px-4 text-left text-sm font-medium text-black outline-none transition ${
          isOpen ? "border-black shadow-sm" : "border-zinc-200 hover:border-zinc-300"
        }`}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span>{selectedWorkspace}</span>
        <span
          className={`text-xs text-zinc-500 transition ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          v
        </span>
      </button>

      {isOpen ? (
        <div
          className="absolute left-0 top-[calc(100%+0.5rem)] z-30 w-56 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1 shadow-2xl shadow-zinc-200/80"
          role="listbox"
        >
          {workspaces.map((workspace) => {
            const isSelected = workspace === selectedWorkspace;

            return (
              <button
                className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                  isSelected
                    ? "bg-black text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-black"
                }`}
                key={workspace}
                onClick={() => {
                  onWorkspaceChange(workspace);
                  setIsOpen(false);
                }}
                role="option"
                aria-selected={isSelected}
                type="button"
              >
                <span>{workspace}</span>
                {isSelected ? <span className="text-xs">Selected</span> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function SearchBar({ selectedWorkspace }: { selectedWorkspace: Workspace }) {
  const searchContext =
    selectedWorkspace === "All systems"
      ? "finance, gym, work, todos"
      : selectedWorkspace.toLowerCase();

  return (
    <label className="relative min-w-0 flex-1">
      <span className="sr-only">Search workspace</span>
      <span className="absolute left-4 top-1/2 size-2 -translate-y-1/2 rounded-full border border-zinc-500" />
      <input
        className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-9 text-sm text-black outline-none transition placeholder:text-zinc-400 focus:border-black focus:bg-white"
        placeholder={`Search ${searchContext}...`}
        type="search"
      />
    </label>
  );
}

function NotificationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState(notifications);
  const menuRef = useRef<HTMLDivElement>(null);
  const unreadCount = items.filter((item) => item.unread).length;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={menuRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Notifications"
        className={`relative grid size-11 shrink-0 place-items-center rounded-xl border bg-white transition ${
          isOpen ? "border-black shadow-sm" : "border-zinc-200 hover:border-black"
        }`}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <BellIcon />
        {unreadCount > 0 ? (
          <span className="absolute right-2 top-2 grid size-4 place-items-center rounded-full bg-black text-[0.6rem] font-semibold text-white">
            {unreadCount}
          </span>
        ) : null}
      </button>

      {isOpen ? (
        <div
          className="absolute right-0 top-[calc(100%+0.5rem)] z-40 w-80 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-200/80"
          role="menu"
        >
          <div className="flex items-center justify-between border-b border-zinc-200 p-4">
            <div>
              <p className="text-sm font-semibold text-black">Notifications</p>
              <p className="mt-1 text-xs text-zinc-500">
                {unreadCount} unread updates
              </p>
            </div>
            <button
              className="rounded-lg px-2 py-1 text-xs font-medium text-zinc-500 transition hover:bg-zinc-100 hover:text-black"
              onClick={() =>
                setItems((currentItems) =>
                  currentItems.map((item) => ({ ...item, unread: false })),
                )
              }
              type="button"
            >
              Mark all read
            </button>
          </div>

          <div className="max-h-80 overflow-y-auto p-1">
            {items.map((item) => (
              <button
                className="flex w-full gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-zinc-100"
                key={`${item.area}-${item.title}`}
                onClick={() => {
                  setItems((currentItems) =>
                    currentItems.map((currentItem) =>
                      currentItem.title === item.title
                        ? { ...currentItem, unread: false }
                        : currentItem,
                    ),
                  );
                  setIsOpen(false);
                }}
                role="menuitem"
                type="button"
              >
                <span
                  className={`mt-1 size-2 shrink-0 rounded-full ${
                    item.unread ? "bg-black" : "bg-zinc-300"
                  }`}
                />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    {item.area}
                  </span>
                  <span className="mt-1 block text-sm font-medium leading-5 text-black">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs text-zinc-500">
                    {item.time}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={menuRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Profile menu"
        className={`grid size-11 shrink-0 place-items-center rounded-xl border bg-white transition ${
          isOpen ? "border-black shadow-sm" : "border-zinc-200 hover:border-black"
        }`}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-black text-xs font-semibold text-white">
          KK
        </span>
      </button>

      {isOpen ? (
        <div
          className="absolute right-0 top-[calc(100%+0.5rem)] z-40 w-72 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-200/80"
          role="menu"
        >
          <div className="border-b border-zinc-200 p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-black text-sm font-semibold text-white">
                KK
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-black">
                  Kunal Kumar
                </p>
                <p className="truncate text-xs text-zinc-500">
                  kunal@workbook.ai
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-1 p-1">
            {profileMenuItems.map((item) => (
              <button
                className="rounded-xl px-3 py-3 text-left transition hover:bg-zinc-100"
                key={item.label}
                onClick={() => setIsOpen(false)}
                role="menuitem"
                type="button"
              >
                <span className="block text-sm font-medium text-black">
                  {item.label}
                </span>
                <span className="mt-1 block text-xs text-zinc-500">
                  {item.detail}
                </span>
              </button>
            ))}
          </div>

          <div className="border-t border-zinc-200 p-1">
            <button
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-black"
              onClick={() => setIsOpen(false)}
              role="menuitem"
              type="button"
            >
              <span>Log out</span>
              <span className="text-xs text-zinc-400">Esc</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function AiButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-expanded={isOpen}
      aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      className={`h-11 rounded-xl border px-4 text-sm font-semibold transition ${
        isOpen
          ? "border-black bg-black text-white"
          : "border-zinc-200 bg-white text-black hover:border-black"
      }`}
      onClick={onClick}
      type="button"
    >
      AI
    </button>
  );
}

function AiChatPanel({
  isOpen,
  selectedWorkspace,
  onClose,
}: {
  isOpen: boolean;
  selectedWorkspace: Workspace;
  onClose: () => void;
}) {
  const [activeChatId, setActiveChatId] = useState(workspaceAiChats[0].id);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const activeChat =
    workspaceAiChats.find((chat) => chat.id === activeChatId) ??
    workspaceAiChats[0];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <aside
      aria-hidden={!isOpen}
      className={`flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-300 ease-out ${
        isOpen
          ? "translate-x-0 scale-100 opacity-100"
          : "pointer-events-none translate-x-4 scale-[0.98] opacity-0"
      }`}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 p-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label={isHistoryOpen ? "Close chat history" : "Open chat history"}
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-zinc-200 bg-white text-black transition hover:border-black"
            onClick={() => setIsHistoryOpen((current) => !current)}
            type="button"
          >
            <MenuIcon />
          </button>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Workbook AI
            </p>
            <h2 className="mt-2 truncate text-xl font-semibold text-black">
              {selectedWorkspace} assistant
            </h2>
          </div>
        </div>
        <button
          aria-label="Close AI assistant"
          className="grid size-10 place-items-center rounded-xl border border-zinc-200 bg-white text-black transition hover:border-black"
          onClick={onClose}
          type="button"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <aside
          className={`absolute bottom-0 left-0 top-0 z-10 w-60 overflow-hidden border-r border-zinc-200 bg-zinc-50 shadow-xl shadow-zinc-200/70 transition-transform duration-300 ${
            isHistoryOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="border-b border-zinc-200 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              History
            </p>
          </div>
          <div className="grid gap-1 p-2">
            {workspaceAiChats.map((chat) => {
              const isActive = chat.id === activeChat.id;

              return (
                <button
                  className={`rounded-xl px-3 py-3 text-left text-sm transition ${
                    isActive
                      ? "bg-black text-white"
                      : "text-zinc-600 hover:bg-white hover:text-black"
                  }`}
                  key={chat.id}
                  onClick={() => {
                    setActiveChatId(chat.id);
                    setIsHistoryOpen(false);
                  }}
                  type="button"
                >
                  <span className="block truncate font-medium">
                    {chat.title}
                  </span>
                  <span
                    className={`mt-1 block text-xs ${
                      isActive ? "text-zinc-300" : "text-zinc-400"
                    }`}
                  >
                    {chat.meta}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="border-b border-zinc-200 p-4">
            <p className="text-sm leading-6 text-zinc-600">
              Ask AI to create plans, update tasks, review finance, tune
              workouts, or summarize what needs attention.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {aiQuickPrompts.map((prompt) => (
                <button
                  className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 transition hover:border-black hover:bg-white hover:text-black"
                  key={prompt}
                  type="button"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <div className="grid gap-3">
              {activeChat.messages.map((message, index) => {
                const isUser = message.author === "user";

                return (
                  <div
                    className={`flex ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                    key={`${message.author}-${index}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                        isUser
                          ? "bg-black text-white"
                          : "border border-zinc-200 bg-zinc-50 text-zinc-700"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <form
            className="border-t border-zinc-200 p-4"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="sr-only" htmlFor="ai-message">
              Message AI assistant
            </label>
            <div className="flex gap-2">
              <input
                className="h-12 min-w-0 flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm text-black outline-none transition placeholder:text-zinc-400 focus:border-black focus:bg-white"
                id="ai-message"
                placeholder="Ask AI to get work done..."
                type="text"
              />
              <button
                className="h-12 rounded-xl bg-black px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
                type="submit"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </aside>
  );
}

function CommonAiOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [activeChatId, setActiveChatId] = useState(commonAiChats[0].id);
  const [isHistoryCollapsed, setIsHistoryCollapsed] = useState(true);
  const activeChat =
    commonAiChats.find((chat) => chat.id === activeChatId) ?? commonAiChats[0];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/35 p-4 backdrop-blur-sm">
      <section className="flex h-[min(44rem,calc(100vh-2rem))] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-black/20">
        <div className="flex items-center justify-between border-b border-zinc-200 p-5">
          <div className="flex items-center gap-4">
            <button
              aria-label={
                isHistoryCollapsed ? "Open chat history" : "Close chat history"
              }
              className="grid size-10 place-items-center rounded-xl border border-zinc-200 bg-white text-black transition hover:border-black"
              onClick={() => setIsHistoryCollapsed((current) => !current)}
              type="button"
            >
              <MenuIcon />
            </button>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Common AI
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-black">
                {activeChat.title}
              </h2>
            </div>
          </div>
          <button
            aria-label="Close Common AI"
            className="grid size-10 place-items-center rounded-xl border border-zinc-200 bg-white text-black transition hover:border-black"
            onClick={onClose}
            type="button"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[auto_minmax(0,1fr)]">
          <aside
            className={`min-h-0 overflow-hidden bg-zinc-50 transition-all duration-300 ${
              isHistoryCollapsed ? "w-0 border-r-0" : "w-64 border-r border-zinc-200"
            }`}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
                History
              </p>
              <button
                aria-label="Close chat history"
                className="grid size-9 place-items-center rounded-xl border border-zinc-200 bg-white text-black transition hover:border-black"
                onClick={() =>
                  setIsHistoryCollapsed((current) => !current)
                }
                type="button"
              >
                <MenuIcon />
              </button>
            </div>
            <div className="grid gap-1 p-2">
              {commonAiChats.map((chat) => {
                const isActive = chat.id === activeChat.id;

                return (
                  <button
                    className={`rounded-xl px-3 py-3 text-left text-sm transition ${
                      isActive
                        ? "bg-black text-white"
                        : "text-zinc-600 hover:bg-white hover:text-black"
                    } ${isHistoryCollapsed ? "text-center" : ""}`}
                    key={chat.id}
                    onClick={() => {
                      setActiveChatId(chat.id);
                      setIsHistoryCollapsed(true);
                    }}
                    title={chat.title}
                    type="button"
                  >
                    <span className="block font-medium">
                      {chat.title}
                    </span>
                    <span
                      className={`mt-1 block text-xs ${
                        isActive
                            ? "text-zinc-300"
                            : "text-zinc-400"
                      }`}
                    >
                      {chat.meta}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="flex min-h-0 flex-col">
            <div className="border-b border-zinc-200 p-4">
              <div className="flex flex-wrap gap-2">
                {[
                  "What should I do next?",
                  "Plan my week",
                  "Find risks",
                  "Summarize everything",
                ].map((prompt) => (
                  <button
                    className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 transition hover:border-black hover:bg-white hover:text-black"
                    key={prompt}
                    type="button"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-5">
              <div className="grid gap-3">
                {activeChat.messages.map((message, index) => {
                  const isUser = message.author === "user";

                  return (
                    <div
                      className={`flex ${
                        isUser ? "justify-end" : "justify-start"
                      }`}
                      key={`${message.author}-${index}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                          isUser
                            ? "bg-black text-white"
                            : "border border-zinc-200 bg-zinc-50 text-zinc-700"
                        }`}
                      >
                        {message.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <form
              className="border-t border-zinc-200 p-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="sr-only" htmlFor="common-ai-message">
                Message Common AI
              </label>
              <div className="flex gap-2">
                <input
                  className="h-12 min-w-0 flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm text-black outline-none transition placeholder:text-zinc-400 focus:border-black focus:bg-white"
                  id="common-ai-message"
                  placeholder="Ask Common AI anything..."
                  type="text"
                />
                <button
                  className="h-12 rounded-xl bg-black px-5 text-sm font-semibold text-white transition hover:bg-zinc-800"
                  type="submit"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function DailyBriefOverlay({
  isOpen,
  view,
  selectedWorkspace,
  onClose,
}: {
  isOpen: boolean;
  view: DashboardView;
  selectedWorkspace: Workspace;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/35 p-4 backdrop-blur-sm">
      <section className="flex h-[min(38rem,calc(100vh-2rem))] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-black/20">
        <div className="flex items-center justify-between border-b border-zinc-200 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Daily briefing
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-black">
              {selectedWorkspace} overview for today
            </h2>
          </div>
          <button
            aria-label="Close daily briefing"
            className="grid size-10 place-items-center rounded-xl border border-zinc-200 bg-white text-black transition hover:border-black"
            onClick={onClose}
            type="button"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-5">
          <div className="rounded-2xl bg-zinc-50 p-5">
            <p className="text-lg leading-8 text-zinc-700">{view.sidebarBrief}</p>
            <p className="mt-4 text-lg leading-8 text-zinc-700">
              {view.synthesis}
            </p>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
              Things to notice
            </h3>
            <ul className="mt-4 grid gap-3">
              {view.cards.slice(0, 3).map((card) => (
                <li
                  className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-3 last:border-b-0"
                  key={card.label}
                >
                  <div>
                    <p className="text-sm font-semibold text-black">
                      {card.title}
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">{card.meta}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                    {card.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
              Do today
            </h3>
            <div className="mt-4 grid gap-3">
              {view.actions.slice(0, 3).map((action) => (
                <label
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700"
                  key={action}
                >
                  <input className="size-4 accent-black" type="checkbox" />
                  <span>{action}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Sidebar({
  view,
  isCollapsed,
  onToggle,
  activePanel,
  onPanelChange,
  activeNavItem,
  onNavItemChange,
  onCommonAiOpen,
  onDailyBriefOpen,
}: {
  view: DashboardView;
  isCollapsed: boolean;
  onToggle: () => void;
  activePanel: MainPanel;
  onPanelChange: (panel: MainPanel) => void;
  activeNavItem: string;
  onNavItemChange: (item: NavItem) => void;
  onCommonAiOpen: () => void;
  onDailyBriefOpen: () => void;
}) {
  return (
    <aside
      className={`flex min-h-0 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 p-3 transition-all duration-300 ${
        isCollapsed ? "lg:w-20" : "lg:w-auto"
      }`}
    >
      <div className="border-b border-zinc-200 pb-4">
        <div className="flex items-center justify-between gap-3">
          <div className={isCollapsed ? "sr-only" : ""}>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Menu
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-black">
              {view.sidebarTitle}
            </h2>
          </div>
          <button
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-zinc-200 bg-white text-black transition hover:border-black"
            onClick={onToggle}
            type="button"
          >
            <SidebarToggleIcon isCollapsed={isCollapsed} />
          </button>
        </div>
      </div>
      <nav className="mt-4 grid gap-2">
        {view.navItems.map((item) => (
          <button
            aria-label={isCollapsed ? item.label : undefined}
            className={`flex items-center rounded-xl text-sm font-medium transition ${
              item.label === activeNavItem && activePanel === "dashboard"
                ? "bg-black text-white"
                : "text-zinc-600 hover:bg-white hover:text-black"
            } ${isCollapsed ? "justify-center px-2 py-3" : "justify-between px-4 py-3"}`}
            key={item.label}
            onClick={() => {
              onPanelChange("dashboard");
              onNavItemChange(item);
            }}
            title={isCollapsed ? item.label : undefined}
            type="button"
          >
            <span className={isCollapsed ? "text-xs font-semibold" : ""}>
              {isCollapsed ? item.label.slice(0, 2) : item.label}
            </span>
            <span
              className={`${isCollapsed ? "sr-only" : ""} ${
                item.label === activeNavItem && activePanel === "dashboard"
                  ? "text-zinc-300"
                  : "text-zinc-400"
              }`}
            >
              {item.count}
            </span>
          </button>
        ))}
      </nav>
      <button
        aria-label={isCollapsed ? "Common AI" : undefined}
        className={`mt-auto flex items-center rounded-xl text-sm font-medium text-zinc-600 transition hover:bg-white hover:text-black ${
          isCollapsed ? "justify-center px-2 py-3" : "justify-between px-4 py-3"
        }`}
        onClick={onCommonAiOpen}
        title={isCollapsed ? "Common AI" : undefined}
        type="button"
      >
        <span className={isCollapsed ? "text-xs font-semibold" : ""}>
          {isCollapsed ? "CA" : "Common AI"}
        </span>
        <span className={isCollapsed ? "sr-only" : "text-zinc-400"}>Ask</span>
      </button>
      <button
        aria-label={isCollapsed ? "Profile" : undefined}
        className={`mt-2 flex items-center rounded-xl text-sm font-medium transition ${
          activePanel === "profile"
            ? "bg-black text-white"
            : "text-zinc-600 hover:bg-white hover:text-black"
        } ${isCollapsed ? "justify-center px-2 py-3" : "justify-between px-4 py-3"}`}
        onClick={() => onPanelChange("profile")}
        title={isCollapsed ? "Profile" : undefined}
        type="button"
      >
        <span className={isCollapsed ? "text-xs font-semibold" : ""}>
          {isCollapsed ? "Pr" : "Profile"}
        </span>
        <span
          className={`${isCollapsed ? "sr-only" : ""} ${
            activePanel === "profile" ? "text-zinc-300" : "text-zinc-400"
          }`}
        >
          KK
        </span>
      </button>
      <button
        aria-label={isCollapsed ? "Daily brief" : undefined}
        className={`mt-3 rounded-2xl border border-zinc-200 bg-white text-left transition hover:border-black ${
          isCollapsed ? "p-3 text-center" : "p-5"
        }`}
        onClick={onDailyBriefOpen}
        title={isCollapsed ? "Daily brief" : undefined}
        type="button"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
          {isCollapsed ? "DB" : "Daily brief"}
        </p>
        <p
          className={`mt-3 text-sm font-medium leading-6 text-black ${
            isCollapsed ? "sr-only" : ""
          }`}
        >
          Open today&apos;s briefing
        </p>
        <p
          className={`mt-2 text-xs text-zinc-500 ${
            isCollapsed ? "sr-only" : ""
          }`}
        >
          Brief, signals, and actions
        </p>
      </button>
    </aside>
  );
}

function TopBar({
  selectedWorkspace,
  onWorkspaceChange,
  isAiOpen,
  onAiToggle,
}: {
  selectedWorkspace: Workspace;
  onWorkspaceChange: (workspace: Workspace) => void;
  isAiOpen: boolean;
  onAiToggle: () => void;
}) {
  return (
    <header className="shrink-0 grid gap-3 lg:grid-cols-[auto_auto_1fr_auto] lg:items-center">
      <div className="flex items-center justify-between gap-3">
        <Logo />
        <div className="flex items-center gap-2 lg:hidden">
          <NotificationMenu />
          <ProfileMenu />
          <AiButton isOpen={isAiOpen} onClick={onAiToggle} />
        </div>
      </div>
      <WorkspaceSelect
        selectedWorkspace={selectedWorkspace}
        onWorkspaceChange={onWorkspaceChange}
      />
      <SearchBar selectedWorkspace={selectedWorkspace} />
      <div className="hidden items-center gap-2 lg:flex">
        <NotificationMenu />
        <ProfileMenu />
        <AiButton isOpen={isAiOpen} onClick={onAiToggle} />
      </div>
    </header>
  );
}

function ProfileContent() {
  return (
    <section className="min-h-0 overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
            Profile management
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
            Manage your account, AI memory, and workspace preferences.
          </h1>
        </div>
        <button className="h-12 rounded-xl bg-black px-6 text-sm font-medium text-white transition hover:bg-zinc-800">
          Save changes
        </button>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
          <div className="flex items-center gap-4">
            <span className="grid size-16 place-items-center rounded-2xl bg-black text-lg font-semibold text-white">
              KK
            </span>
            <div>
              <h2 className="text-2xl font-semibold text-black">
                Kunal Kumar
              </h2>
              <p className="mt-1 text-sm text-zinc-500">kunal@workbook.ai</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3">
            {[
              ["Plan", "Pro workspace"],
              ["Timezone", "Asia/Kolkata"],
              ["AI memory", "Enabled"],
              ["Last sync", "Today"],
            ].map(([label, value]) => (
              <div
                className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm"
                key={label}
              >
                <span className="text-zinc-500">{label}</span>
                <span className="font-medium text-black">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-xl font-semibold text-black">
              Personal details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-black">
                Full name
                <input
                  className="h-12 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm outline-none transition focus:border-black focus:bg-white"
                  defaultValue="Kunal Kumar"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-black">
                Email
                <input
                  className="h-12 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm outline-none transition focus:border-black focus:bg-white"
                  defaultValue="kunal@workbook.ai"
                  type="email"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            <h2 className="text-xl font-semibold text-black">
              AI preferences
            </h2>
            <div className="mt-5 grid gap-3">
              {[
                "Remember finance and workout preferences",
                "Suggest daily plans automatically",
                "Show proactive deadline warnings",
              ].map((item) => (
                <label
                  className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-medium text-zinc-700"
                  key={item}
                >
                  <span>{item}</span>
                  <input
                    className="size-4 accent-black"
                    defaultChecked
                    type="checkbox"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardContent({ view }: { view: DashboardView }) {
  return (
    <section className="min-h-0 overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
            {view.eyebrow}
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
            {view.title}
          </h1>
        </div>
        <button className="h-12 rounded-xl bg-black px-6 text-sm font-medium text-white transition hover:bg-zinc-800">
          {view.cta}
        </button>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-4">
        {view.cards.map((card) => (
          <article
            className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5"
            key={card.label}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
              {card.label}
            </p>
            <h3 className="mt-5 text-xl font-semibold leading-7 text-black">
              {card.title}
            </h3>
            <p className="mt-3 text-sm text-zinc-500">{card.meta}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-zinc-200 bg-black p-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">
            AI synthesis
          </p>
          <p className="mt-8 text-2xl font-medium leading-9">
            {view.synthesis}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
            Next actions
          </p>
          <div className="mt-5 grid gap-3">
            {view.actions.map((item) => (
              <label
                className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-zinc-700"
                key={item}
              >
                <input className="size-4 accent-black" type="checkbox" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GymContent({
  view,
  activeNavItem,
}: {
  view: DashboardView;
  activeNavItem: string;
}) {
  if (activeNavItem === "Workouts") {
    return (
      <section className="min-h-0 overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-6 border-b border-zinc-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
              Workout library
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
              Review sessions, exercises, volume, and training history.
            </h1>
          </div>
          <button className="h-12 rounded-xl bg-black px-6 text-sm font-medium text-white transition hover:bg-zinc-800">
            Add workout
          </button>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Recent workouts
            </p>
            <div className="mt-5 grid gap-3">
              {[
                ["Upper strength", "Today", "5 exercises", "72 min"],
                ["Push volume", "May 9", "6 exercises", "64 min"],
                ["Leg strength", "May 7", "5 exercises", "78 min"],
                ["Pull volume", "May 5", "6 exercises", "69 min"],
              ].map(([name, date, exercises, time]) => (
                <div
                  className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm sm:grid-cols-[1fr_auto_auto]"
                  key={name}
                >
                  <div>
                    <p className="font-semibold text-black">{name}</p>
                    <p className="mt-1 text-zinc-500">{date}</p>
                  </div>
                  <span className="text-zinc-500">{exercises}</span>
                  <span className="font-medium text-zinc-700">{time}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-black p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">
              Volume this week
            </p>
            <p className="mt-6 text-5xl font-semibold">18</p>
            <p className="mt-3 text-sm text-zinc-400">working sets completed</p>
            <div className="mt-6 grid gap-3 text-sm">
              {["Chest 8 sets", "Back 6 sets", "Shoulders 4 sets"].map(
                (item) => (
                  <div
                    className="rounded-xl border border-white/10 bg-white/10 px-4 py-3"
                    key={item}
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (activeNavItem === "Nutrition") {
    return (
      <section className="min-h-0 overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
            Nutrition
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
            Track calories, protein, hydration, and meal timing.
          </h1>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Calories", "1,620", "530 remaining"],
            ["Protein", "87g", "58g remaining"],
            ["Water", "2.1L", "0.9L remaining"],
          ].map(([label, value, detail]) => (
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5" key={label}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">{label}</p>
              <p className="mt-5 text-3xl font-semibold text-black">{value}</p>
              <p className="mt-2 text-sm text-zinc-500">{detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">Meals today</p>
          <div className="mt-5 grid gap-3">
            {[
              ["Breakfast", "Oats, whey, banana", "42g protein"],
              ["Lunch", "Rice, paneer, salad", "45g protein"],
              ["Dinner idea", "Chicken bowl with yogurt", "58g target"],
            ].map(([meal, food, protein]) => (
              <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-3 text-sm" key={meal}>
                <div>
                  <p className="font-semibold text-black">{meal}</p>
                  <p className="mt-1 text-zinc-500">{food}</p>
                </div>
                <span className="font-medium text-zinc-700">{protein}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (activeNavItem === "Recovery") {
    return (
      <section className="min-h-0 overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">Recovery</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
            Understand readiness before you train hard.
          </h1>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-2xl border border-zinc-200 bg-black p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">Readiness</p>
            <p className="mt-6 text-6xl font-semibold">82%</p>
            <p className="mt-4 text-lg leading-8 text-zinc-300">
              Good to train, but keep intensity moderate and avoid extra leg volume.
            </p>
          </div>
          <div className="grid gap-3">
            {[
              ["Sleep", "7h 40m", "Good"],
              ["Soreness", "Low", "Upper body clear"],
              ["Stress", "Medium", "Work block heavy"],
              ["Mobility", "12 min", "Recommended"],
            ].map(([label, value, detail]) => (
              <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm" key={label}>
                <div>
                  <p className="font-semibold text-black">{label}</p>
                  <p className="mt-1 text-zinc-500">{detail}</p>
                </div>
                <span className="font-semibold text-black">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (activeNavItem === "Progress") {
    return (
      <section className="min-h-0 overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">Progress</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
            See strength changes, consistency, and body metrics.
          </h1>
        </div>
        <div className="mt-6 grid gap-4 xl:grid-cols-4">
          {[
            ["Bench press", "+5 kg", "Last 30 days"],
            ["Squat", "+7.5 kg", "Last 30 days"],
            ["Body weight", "-1.2 kg", "This month"],
            ["Consistency", "86%", "Sessions done"],
          ].map(([label, value, detail]) => (
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5" key={label}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">{label}</p>
              <p className="mt-5 text-3xl font-semibold text-black">{value}</p>
              <p className="mt-2 text-sm text-zinc-500">{detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">Recent personal records</p>
          <div className="mt-5 grid gap-3">
            {["Bench press 72.5 kg x 6", "Lat pulldown 61 kg x 8", "Squat 95 kg x 5"].map((record) => (
              <div className="rounded-xl bg-zinc-50 px-4 py-3 text-sm font-medium text-black" key={record}>{record}</div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (activeNavItem === "AI coach") {
    return (
      <section className="min-h-0 overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">AI coach</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
            Get training decisions based on recovery, schedule, and goals.
          </h1>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-2xl border border-zinc-200 bg-black p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">Recommendation</p>
            <p className="mt-6 text-2xl font-medium leading-9">{view.synthesis}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">Ask coach</p>
            <div className="mt-5 grid gap-3">
              {["Adjust today workout", "Build next week split", "Review soreness", "Suggest dinner"].map((prompt) => (
                <button className="rounded-xl bg-white px-4 py-3 text-left text-sm font-medium text-zinc-700 transition hover:text-black" key={prompt} type="button">
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-0 overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
            Gym tracker
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
            Track workouts, recovery, nutrition, and strength progress.
          </h1>
        </div>
        <button className="h-12 rounded-xl bg-black px-6 text-sm font-medium text-white transition hover:bg-zinc-800">
          Start workout
        </button>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-4">
        {gymStats.map((stat) => (
          <article
            className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5"
            key={stat.label}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
              {stat.label}
            </p>
            <p className="mt-5 text-3xl font-semibold text-black">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-zinc-500">{stat.detail}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Today&apos;s session
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-black">
                Upper body strength
              </h2>
            </div>
            <span className="rounded-xl bg-black px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              6:30 PM
            </span>
          </div>

          <div className="mt-5 grid gap-3">
            {gymExercises.map((exercise) => (
              <label
                className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm sm:grid-cols-[1fr_auto_auto]"
                key={exercise.name}
              >
                <span className="flex items-center gap-3 font-medium text-black">
                  <input
                    className="size-4 accent-black"
                    defaultChecked={exercise.done}
                    type="checkbox"
                  />
                  {exercise.name}
                </span>
                <span className="text-zinc-500">{exercise.sets}</span>
                <span className="font-medium text-zinc-700">{exercise.load}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-2xl border border-zinc-200 bg-black p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">
              AI coach
            </p>
            <p className="mt-5 text-xl font-medium leading-8">
              {view.synthesis}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Recovery inputs
            </p>
            <div className="mt-5 grid gap-3">
              {[
                ["Sleep", "7h 40m"],
                ["Soreness", "Low"],
                ["Steps", "6,420"],
              ].map(([label, value]) => (
                <div
                  className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm"
                  key={label}
                >
                  <span className="text-zinc-500">{label}</span>
                  <span className="font-medium text-black">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
            Weekly split
          </p>
          <div className="mt-5 grid gap-3">
            {gymWeek.map(([day, plan, status]) => (
              <div
                className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm"
                key={day}
              >
                <div>
                  <p className="font-semibold text-black">{day}</p>
                  <p className="mt-1 text-zinc-500">{plan}</p>
                </div>
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
            Nutrition target
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              ["Calories", "1,620 / 2,150"],
              ["Protein", "87g / 145g"],
              ["Water", "2.1L / 3L"],
            ].map(([label, value]) => (
              <div className="rounded-xl bg-zinc-50 p-4" key={label}>
                <p className="text-sm text-zinc-500">{label}</p>
                <p className="mt-3 text-lg font-semibold text-black">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
            <p className="text-sm font-medium text-black">Next meal idea</p>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Add a high-protein dinner after training: rice, chicken, vegetables,
              and yogurt keeps the protein target realistic.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MainContent({
  view,
  activePanel,
  selectedWorkspace,
  activeNavItem,
}: {
  view: DashboardView;
  activePanel: MainPanel;
  selectedWorkspace: Workspace;
  activeNavItem: string;
}) {
  if (activePanel === "profile") {
    return <ProfileContent />;
  }

  if (selectedWorkspace === "Gym") {
    return <GymContent view={view} activeNavItem={activeNavItem} />;
  }

  return <DashboardContent view={view} />;
}

export function DashboardShell() {
  const [selectedWorkspace, setSelectedWorkspace] =
    useState<Workspace>("All systems");
  const [activePanel, setActivePanel] = useState<MainPanel>("dashboard");
  const [activeNavItem, setActiveNavItem] = useState(
    dashboardViews["All systems"].navItems[0].label,
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isCommonAiOpen, setIsCommonAiOpen] = useState(false);
  const [isDailyBriefOpen, setIsDailyBriefOpen] = useState(false);
  const [shouldRenderAiPanel, setShouldRenderAiPanel] = useState(false);
  const activeView = dashboardViews[selectedWorkspace];
  const workspaceColumns = isAiOpen
    ? isSidebarCollapsed
      ? "lg:grid-cols-[5rem_minmax(0,1fr)_24rem]"
      : "lg:grid-cols-[17rem_minmax(0,1fr)_24rem]"
    : isSidebarCollapsed
      ? "lg:grid-cols-[5rem_minmax(0,1fr)_0rem]"
      : "lg:grid-cols-[17rem_minmax(0,1fr)_0rem]";

  useEffect(() => {
    if (isAiOpen) {
      return;
    }

    if (!shouldRenderAiPanel) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setShouldRenderAiPanel(false);
    }, 300);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isAiOpen, shouldRenderAiPanel]);

  function handleAiToggle() {
    if (isAiOpen) {
      setIsAiOpen(false);
      return;
    }

    setShouldRenderAiPanel(true);
    setIsAiOpen(true);
  }

  function handleWorkspaceChange(workspace: Workspace) {
    setSelectedWorkspace(workspace);
    setActivePanel("dashboard");
    setActiveNavItem(dashboardViews[workspace].navItems[0].label);
  }

  return (
    <main className="h-screen overflow-hidden bg-white text-black">
      <div className="flex h-screen flex-col overflow-hidden bg-white p-3 sm:p-5">
        <TopBar
          selectedWorkspace={selectedWorkspace}
          onWorkspaceChange={handleWorkspaceChange}
          isAiOpen={isAiOpen}
          onAiToggle={handleAiToggle}
        />
        <div
          className={`mt-4 grid min-h-0 flex-1 overflow-hidden gap-4 transition-[grid-template-columns] duration-300 ${workspaceColumns}`}
        >
          <Sidebar
            view={activeView}
            isCollapsed={isSidebarCollapsed}
            onToggle={() => setIsSidebarCollapsed((current) => !current)}
            activePanel={activePanel}
            onPanelChange={setActivePanel}
            activeNavItem={activeNavItem}
            onNavItemChange={(item) => setActiveNavItem(item.label)}
            onCommonAiOpen={() => setIsCommonAiOpen(true)}
            onDailyBriefOpen={() => setIsDailyBriefOpen(true)}
          />
          <MainContent
            view={activeView}
            activePanel={activePanel}
            selectedWorkspace={selectedWorkspace}
            activeNavItem={activeNavItem}
          />
          {shouldRenderAiPanel ? (
            <AiChatPanel
              isOpen={isAiOpen}
              selectedWorkspace={selectedWorkspace}
              onClose={() => setIsAiOpen(false)}
            />
          ) : null}
        </div>
        <CommonAiOverlay
          isOpen={isCommonAiOpen}
          onClose={() => setIsCommonAiOpen(false)}
        />
        <DailyBriefOverlay
          isOpen={isDailyBriefOpen}
          view={activeView}
          selectedWorkspace={selectedWorkspace}
          onClose={() => setIsDailyBriefOpen(false)}
        />
      </div>
    </main>
  );
}
