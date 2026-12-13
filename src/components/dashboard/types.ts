export const workspaces = [
  "All systems",
  "Finance",
  "Gym",
  "Work",
  "Todos",
] as const;

export type Workspace = (typeof workspaces)[number];
export type NavItem = {
  label: string;
  count: string;
  href: string;
  active?: boolean;
};

export type ChatMessage = {
  author: string;
  text: string;
};

export type ChatThread = {
  id: string;
  title: string;
  meta: string;
  messages: ChatMessage[];
};

export type DashboardView = {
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
