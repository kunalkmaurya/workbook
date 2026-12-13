export type TodoBucket = "today" | "inbox" | "errands" | "home" | "waiting";
export type TodoPriority = "high" | "medium" | "low";

export type TodoItem = {
  id: string;
  title: string;
  bucket: TodoBucket;
  priority: TodoPriority;
  done: boolean;
  createdAt: string;
};

export type TodoSortingTip = {
  id: string;
  tone: "info" | "warning" | "positive";
  bucket: string;
  title: string;
  detail: string;
};

export type TodosSnapshot = {
  todayCount: number;
  inboxCount: number;
  errandsCount: number;
  homeCount: number;
  waitingCount: number;
  items: TodoItem[];
  sortingTips: TodoSortingTip[];
};
