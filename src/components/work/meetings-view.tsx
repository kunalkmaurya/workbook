"use client";

import { useState } from "react";
import type { WorkMeetingItem } from "./types";

export function MeetingsView({ initialMeetings }: { initialMeetings: WorkMeetingItem[] }) {
  const [meetings, setMeetings] = useState(initialMeetings);
  const [title, setTitle] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [attendees, setAttendees] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/work/meetings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, timeSlot, attendees }),
      });
      if (res.ok) {
        const data = (await res.json()) as { meetings: WorkMeetingItem[] };
        setMeetings(data.meetings);
        setTitle("");
        setTimeSlot("");
        setAttendees("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleTogglePrep(id: string, prepDone: boolean) {
    const res = await fetch(`/api/work/meetings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prepDone: !prepDone }),
    });
    if (res.ok) {
      const data = (await res.json()) as { meetings: WorkMeetingItem[] };
      setMeetings(data.meetings);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/work/meetings/${id}`, { method: "DELETE" });
    if (res.ok) setMeetings((prev) => prev.filter((m) => m.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Work • Meetings
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Calendar & meeting prep
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-[1fr_11rem_10rem_auto]">
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Meeting title"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          placeholder="10:00 AM - 10:30 AM"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <input
          value={attendees}
          onChange={(e) => setAttendees(e.target.value)}
          placeholder="Attendees"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Adding..." : "Add meeting"}
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-white">
        {meetings.map((m) => (
          <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm font-semibold text-[#161616]">{m.title}</p>
              <p className="font-mono text-xs text-[#525252]">
                {m.timeSlot} {m.attendees ? `• ${m.attendees}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleTogglePrep(m.id, m.prepDone)}
                className={`px-3 py-1 text-xs font-medium ${
                  m.prepDone ? "bg-[#DEFBE6] text-[#0E6027]" : "bg-[#0F62FE] text-white hover:bg-[#0353E9]"
                }`}
              >
                {m.prepDone ? "Prep ready" : "Mark prepped"}
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(m.id)}
                className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
