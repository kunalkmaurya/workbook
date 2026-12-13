export type WorkProjectItem = {
  id: string;
  name: string;
  status: "active" | "in_review" | "completed";
  priority: "high" | "medium" | "low";
};

export type WorkMeetingItem = {
  id: string;
  title: string;
  timeSlot: string;
  attendees: string;
  prepDone: boolean;
};

export type WorkDeadlineItem = {
  id: string;
  title: string;
  projectName: string;
  dueDate: string;
  completed: boolean;
};

export type WorkNoteItem = {
  id: string;
  title: string;
  tag: string;
  content: string;
  createdAt: string;
};

export type WorkAssistantTip = {
  id: string;
  tone: "info" | "warning" | "positive";
  area: string;
  title: string;
  detail: string;
};

export type WorkSnapshot = {
  activeProjectsCount: number;
  unpreparedMeetingsCount: number;
  openDeadlinesCount: number;
  notesCount: number;
  projects: WorkProjectItem[];
  meetings: WorkMeetingItem[];
  deadlines: WorkDeadlineItem[];
  notes: WorkNoteItem[];
  assistantTips: WorkAssistantTip[];
};
