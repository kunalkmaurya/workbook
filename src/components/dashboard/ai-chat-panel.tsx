"use client";

import { useState } from "react";
import { aiQuickPrompts, workspaceAiChats } from "./data";
import { CloseIcon, MenuIcon } from "./icons";
import type { ChatThread, Workspace } from "./types";

export function AiChatPanel({
  isOpen,
  selectedWorkspace,
  onClose,
}: {
  isOpen: boolean;
  selectedWorkspace: Workspace;
  onClose: () => void;
}) {
  const [chats, setChats] = useState<ChatThread[]>(workspaceAiChats);
  const [activeChatId, setActiveChatId] = useState(workspaceAiChats[0].id);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const activeChat = chats.find((c) => c.id === activeChatId) ?? chats[0];

  function handleSend(text: string) {
    const clean = text.trim();
    if (!clean) return;
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                { author: "user", text: clean },
                { author: "ai", text: `Got it for ${selectedWorkspace}: I will organize "${clean}" into your active plan.` },
              ],
            }
          : c,
      ),
    );
    setDraft("");
  }

  return (
    <aside
      aria-hidden={!isOpen}
      className={`flex min-h-0 w-full shrink-0 flex-col overflow-hidden border-t border-[#E0E0E0] bg-white p-4 transition-all duration-300 md:w-80 md:border-t-0 md:border-l lg:w-96 ${
        isOpen ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-6 opacity-0"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#E0E0E0] pb-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            aria-label="Toggle chat history"
            onClick={() => setIsHistoryOpen((c) => !c)}
            type="button"
            className="grid size-8 shrink-0 place-items-center bg-[#F4F4F4] text-[#161616] hover:bg-[#E0E0E0]"
          >
            <MenuIcon />
          </button>
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#0F62FE]">
              AI Assistant
            </p>
            <h2 className="truncate text-sm font-semibold text-[#161616]">
              {activeChat.title}
            </h2>
          </div>
        </div>
        <button
          aria-label="Close AI chat"
          onClick={onClose}
          type="button"
          className="grid size-8 shrink-0 place-items-center bg-[#F4F4F4] text-[#161616] hover:bg-[#E0E0E0]"
        >
          <CloseIcon />
        </button>
      </div>

      {isHistoryOpen ? (
        <div className="mt-3 grid border border-[#E0E0E0] bg-[#F4F4F4]">
          {chats.map((chat) => (
            <button
              key={chat.id}
              type="button"
              onClick={() => {
                setActiveChatId(chat.id);
                setIsHistoryOpen(false);
              }}
              className={`flex items-center justify-between border-b border-[#E0E0E0] px-3 py-2 text-left text-xs last:border-b-0 ${
                chat.id === activeChat.id
                  ? "border-l-4 border-l-[#0F62FE] bg-[#E8E8E8] font-semibold text-[#161616]"
                  : "text-[#525252] hover:bg-white"
              }`}
            >
              <span>{chat.title}</span>
              <span className="font-mono">{chat.meta}</span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-3 flex-1 space-y-2.5 overflow-y-auto pr-1">
        {activeChat.messages.map((msg, i) => (
          <div
            key={`${msg.author}-${i}`}
            className={`p-3.5 text-sm leading-6 ${
              msg.author === "ai"
                ? "border-l-2 border-[#0F62FE] bg-[#F4F4F4] text-[#161616]"
                : "bg-[#161616] text-white"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {aiQuickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => handleSend(prompt)}
            className="border border-[#E0E0E0] bg-[#F4F4F4] px-2.5 py-1 text-xs font-medium text-[#161616] transition hover:bg-[#D0E2FF] hover:text-[#0043CE]"
          >
            {prompt}
          </button>
        ))}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); handleSend(draft); }} className="mt-3 flex border-t border-[#E0E0E0] pt-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask anything..."
          className="h-10 flex-1 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3.5 text-sm text-[#161616] outline-none focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F62FE]"
        />
        <button
          type="submit"
          className="h-10 bg-[#0F62FE] px-4 text-xs font-medium text-white hover:bg-[#0353E9]"
        >
          Send
        </button>
      </form>
    </aside>
  );
}
