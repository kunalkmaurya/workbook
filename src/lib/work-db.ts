import type {
  WorkAssistantTip,
  WorkDeadlineItem,
  WorkMeetingItem,
  WorkNoteItem,
  WorkProjectItem,
  WorkSnapshot,
} from "@/components/work/types";
import { query } from "./db";

export async function ensureUserWorkSeeded(userId: string): Promise<void> {
  const existing = await query<{ count: string }>(
    `
      SELECT (
        (SELECT COUNT(*) FROM work_projects WHERE user_id = $1) +
        (SELECT COUNT(*) FROM work_meetings WHERE user_id = $1) +
        (SELECT COUNT(*) FROM work_deadlines WHERE user_id = $1) +
        (SELECT COUNT(*) FROM work_notes WHERE user_id = $1)
      )::text AS count
    `,
    [userId],
  );

  if (Number(existing.rows[0]?.count ?? "0") > 0) return;

  await query(
    `
      INSERT INTO work_projects (user_id, name, status, priority)
      VALUES
        ($1, 'Workbook AI Platform', 'active', 'high'),
        ($1, 'Q2 Design System Migration', 'in_review', 'high'),
        ($1, 'Postgres Auth Hardening', 'completed', 'medium')
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO work_meetings (user_id, title, time_slot, attendees, prep_done)
      VALUES
        ($1, 'Launch Readiness Review', '11:30 AM - 12:15 PM', 'Product, Design', false),
        ($1, 'Engineering Architecture Sync', '02:30 PM - 03:00 PM', 'Core Team', true),
        ($1, 'Weekly Sprint Retro', '04:30 PM - 05:00 PM', 'Full Squad', true)
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO work_deadlines (user_id, title, project_name, due_date, completed)
      VALUES
        ($1, 'Ship Carbon UI Shell', 'Workbook AI Platform', CURRENT_DATE + INTERVAL '1 day', false),
        ($1, 'Finalize API Security Audit', 'Postgres Auth Hardening', CURRENT_DATE + INTERVAL '3 days', false),
        ($1, 'Publish Release Notes', 'Q2 Design System Migration', CURRENT_DATE, true)
    `,
    [userId],
  );

  await query(
    `
      INSERT INTO work_notes (user_id, title, tag, content)
      VALUES
        ($1, '10 AM Deep Work Checklist', 'Focus', 'Keep notifications muted until 12 PM. Finish Finance & Gym API verification first.'),
        ($1, 'Launch Review Talking Points', 'Meetings', 'Highlight 150-line component architecture, Carbon tokens, and Postgres session security.')
    `,
    [userId],
  );
}

function buildWorkTips(
  projects: WorkProjectItem[],
  meetings: WorkMeetingItem[],
  deadlines: WorkDeadlineItem[],
): WorkAssistantTip[] {
  const tips: WorkAssistantTip[] = [];
  const needPrep = meetings.filter((m) => !m.prepDone);
  const openDeadlines = deadlines.filter((d) => !d.completed);
  const highPriority = projects.filter((p) => p.status !== "completed" && p.priority === "high");

  if (needPrep.length > 0) {
    tips.push({
      id: "meeting-prep",
      tone: "warning",
      area: "Meetings",
      title: `${needPrep.length} meeting needs prep: ${needPrep[0].title}`,
      detail: `Scheduled at ${needPrep[0].timeSlot} with ${needPrep[0].attendees || "team"}. Block 15 minutes before it starts.`,
    });
  }

  if (openDeadlines.length > 0) {
    tips.push({
      id: "next-deadline",
      tone: "info",
      area: "Deadlines",
      title: `${openDeadlines.length} open deadlines • Next: ${openDeadlines[0].title}`,
      detail: `Due ${openDeadlines[0].dueDate} under ${openDeadlines[0].projectName}.`,
    });
  }

  if (highPriority.length > 0) {
    tips.push({
      id: "deep-work",
      tone: "positive",
      area: "Focus",
      title: `Protect 10:00 AM block for ${highPriority[0].name}`,
      detail: "Batch Slack and email replies after 4:00 PM to keep momentum on high-priority deliverables.",
    });
  }

  return tips;
}

export async function getWorkSnapshot(userId: string): Promise<WorkSnapshot> {
  await ensureUserWorkSeeded(userId);

  const [pRes, mRes, dRes, nRes] = await Promise.all([
    query<{
      id: string;
      name: string;
      status: "active" | "in_review" | "completed";
      priority: "high" | "medium" | "low";
    }>(
      `SELECT id, name, status, priority FROM work_projects WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId],
    ),
    query<{
      id: string;
      title: string;
      time_slot: string;
      attendees: string;
      prep_done: boolean;
    }>(
      `SELECT id, title, time_slot, attendees, prep_done FROM work_meetings WHERE user_id = $1 ORDER BY created_at ASC`,
      [userId],
    ),
    query<{
      id: string;
      title: string;
      project_name: string;
      due_date: Date;
      completed: boolean;
    }>(
      `SELECT id, title, project_name, due_date, completed FROM work_deadlines WHERE user_id = $1 ORDER BY due_date ASC`,
      [userId],
    ),
    query<{
      id: string;
      title: string;
      tag: string;
      content: string;
      created_at: Date;
    }>(
      `SELECT id, title, tag, content, created_at FROM work_notes WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId],
    ),
  ]);

  const projects: WorkProjectItem[] = pRes.rows;
  const meetings: WorkMeetingItem[] = mRes.rows.map((r) => ({
    id: r.id,
    title: r.title,
    timeSlot: r.time_slot,
    attendees: r.attendees,
    prepDone: r.prep_done,
  }));
  const deadlines: WorkDeadlineItem[] = dRes.rows.map((r) => ({
    id: r.id,
    title: r.title,
    projectName: r.project_name,
    dueDate: r.due_date.toISOString().slice(0, 10),
    completed: r.completed,
  }));
  const notes: WorkNoteItem[] = nRes.rows.map((r) => ({
    id: r.id,
    title: r.title,
    tag: r.tag,
    content: r.content,
    createdAt: r.created_at.toISOString().slice(0, 10),
  }));

  return {
    activeProjectsCount: projects.filter((p) => p.status !== "completed").length,
    unpreparedMeetingsCount: meetings.filter((m) => !m.prepDone).length,
    openDeadlinesCount: deadlines.filter((d) => !d.completed).length,
    notesCount: notes.length,
    projects,
    meetings,
    deadlines,
    notes,
    assistantTips: buildWorkTips(projects, meetings, deadlines),
  };
}
