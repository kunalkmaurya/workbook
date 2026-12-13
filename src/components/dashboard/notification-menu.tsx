"use client";

import { useEffect, useRef, useState } from "react";
import { notifications } from "./data";
import { BellIcon } from "./icons";

export function NotificationMenu() {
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
        aria-haspopup="menu"
        aria-label="Notifications"
        className={`relative grid size-12 shrink-0 place-items-center border-l border-[#393939] text-[#F4F4F4] transition ${
          isOpen ? "bg-[#262626]" : "hover:bg-[#262626]"
        }`}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <BellIcon />
        <span className="absolute right-3 top-3 size-2 rounded-full bg-[#0F62FE]" />
      </button>

      {isOpen ? (
        <div
          className="absolute right-0 top-full z-40 w-80 border border-[#E0E0E0] bg-white text-[#161616] shadow-lg"
          role="menu"
        >
          <div className="flex items-center justify-between border-b border-[#E0E0E0] bg-[#F4F4F4] px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#161616]">
              Notifications
            </p>
            <span className="bg-[#D0E2FF] px-2 py-0.5 text-xs font-medium text-[#0043CE]">
              2 new
            </span>
          </div>
          <div className="divide-y divide-[#E0E0E0]">
            {notifications.map((item) => (
              <button
                key={item.title}
                onClick={() => setIsOpen(false)}
                role="menuitem"
                type="button"
                className="block w-full px-4 py-3 text-left transition hover:bg-[#F4F4F4]"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#525252]">
                  <span className="font-semibold text-[#0F62FE]">{item.area}</span>
                  <span className="font-mono">{item.time}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#161616]">
                  {item.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
