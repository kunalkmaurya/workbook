"use client";

import { useEffect, useRef, useState } from "react";
import { workspaces, type Workspace } from "./types";

export function WorkspaceSelect({
  selectedWorkspace,
  onWorkspaceChange,
}: {
  selectedWorkspace: Workspace;
  onWorkspaceChange: (workspace: Workspace) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={menuRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`flex h-12 min-w-44 items-center justify-between gap-4 border-l border-[#393939] px-4 text-sm font-medium text-[#F4F4F4] transition ${
          isOpen ? "bg-[#262626]" : "hover:bg-[#262626]"
        }`}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span>{selectedWorkspace}</span>
        <svg
          aria-hidden="true"
          className={`size-4 text-[#C6C6C6] transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" />
        </svg>
      </button>

      {isOpen ? (
        <div
          className="absolute left-0 top-full z-40 w-56 border border-[#E0E0E0] bg-white shadow-lg"
          role="listbox"
        >
          {workspaces.map((workspace) => {
            const isSelected = workspace === selectedWorkspace;
            return (
              <button
                key={workspace}
                role="option"
                aria-selected={isSelected}
                type="button"
                onClick={() => {
                  onWorkspaceChange(workspace);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center justify-between border-b border-[#E0E0E0] px-4 py-3 text-left text-sm transition last:border-b-0 ${
                  isSelected
                    ? "border-l-4 border-l-[#0F62FE] bg-[#E8E8E8] font-semibold text-[#161616]"
                    : "text-[#525252] hover:bg-[#F4F4F4] hover:text-[#161616]"
                }`}
              >
                <span>{workspace}</span>
                {isSelected ? <span className="font-mono text-xs text-[#0F62FE]">●</span> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function SearchBar({ selectedWorkspace }: { selectedWorkspace: Workspace }) {
  return (
    <label className="hidden h-12 flex-1 items-center gap-2.5 border-l border-[#393939] bg-[#262626] px-4 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-[#0F62FE] md:flex">
      <svg aria-hidden="true" className="size-4 shrink-0 text-[#A8A8A8]" fill="none" viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.75" />
        <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.75" />
      </svg>
      <span className="sr-only">Search dashboard</span>
      <input
        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#A8A8A8]"
        placeholder={`Search ${selectedWorkspace.toLowerCase()}, tasks, notes...`}
        type="search"
      />
      <span className="bg-[#393939] px-2 py-0.5 font-mono text-[11px] text-[#C6C6C6]">
        ⌘K
      </span>
    </label>
  );
}
