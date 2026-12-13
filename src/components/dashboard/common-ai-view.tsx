"use client";

import { useState } from "react";
import { commonAiChats } from "./data";
import type { ChatThread } from "./types";

export function CommonAiView() {
  const [chats, setChats] = useState<ChatThread[]>(commonAiChats);
  const [activeId, setActiveId] = useState(commonAiChats[0].id);
  const [draft, setDraft] = useState("");
  const active = chats.find((c) => c.id === activeId) ?? chats[0];

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean) return;
    setChats((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                { author: "user", text: clean },
                { author: "ai", text: `Cross-system note: "${clean}" has been factored into your schedule.` },
              ],
            }
          : c,
      ),
    );
    setDraft("");
  }

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden bg-[#F4F4F4]">
      <div className="border-b border-[#E0E0E0] bg-white px-6 py-4">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-0.5 text-xs font-medium text-[#0043CE]">
          Common AI
        </span>
        <h1 className="mt-2 text-2xl font-normal text-[#161616]">
          {active.title}
        </h1>
      </div>

      <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
        <div className="border-b border-[#E0E0E0] bg-white sm:w-64 sm:border-r sm:border-b-0">
          {chats.map((chat) => (
            <button
              key={chat.id}
              type="button"
              onClick={() => setActiveId(chat.id)}
              className={`block w-full border-b border-[#E0E0E0] border-l-4 px-4 py-3 text-left text-xs transition ${
                chat.id === active.id
                  ? "border-l-[#0F62FE] bg-[#E8E8E8] font-semibold text-[#161616]"
                  : "border-l-transparent text-[#525252] hover:bg-[#F4F4F4]"
              }`}
            >
              <p className="truncate">{chat.title}</p>
              <p className="mt-0.5 font-mono text-[11px]">{chat.meta}</p>
            </button>
          ))}
        </div>

        <div className="flex min-h-0 flex-1 flex-col p-5">
          <div className="flex-1 space-y-3 overflow-y-auto">
            {active.messages.map((m, i) => (
              <div
                key={`${m.author}-${i}`}
                className={`p-4 text-sm leading-6 ${
                  m.author === "ai"
                    ? "border-l-2 border-[#0F62FE] bg-white text-[#161616]"
                    : "bg-[#161616] text-white"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="mt-4 flex">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask Common AI across all workspaces..."
              className="h-11 flex-1 border-b border-[#8D8D8D] bg-white px-4 text-sm outline-none focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F62FE]"
            />
            <button
              type="submit"
              className="h-11 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
