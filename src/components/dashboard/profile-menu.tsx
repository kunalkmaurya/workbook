"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { AuthUser } from "@/lib/auth";
import { profileMenuItems } from "./data";
import { formatRole, getInitials } from "./icons";

export function ProfileMenu({
  user,
  onOpenProfile,
}: {
  user: AuthUser;
  onOpenProfile: () => void;
}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const initials = getInitials(user.name);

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

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setIsOpen(false);
      router.push("/login");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Profile menu"
        className={`grid size-12 shrink-0 place-items-center border-l border-[#393939] transition ${
          isOpen ? "bg-[#262626]" : "hover:bg-[#262626]"
        }`}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span className="grid size-7 place-items-center bg-[#0F62FE] text-xs font-semibold text-white">
          {initials}
        </span>
      </button>

      {isOpen ? (
        <div
          className="absolute right-0 top-full z-40 w-72 border border-[#E0E0E0] bg-white text-[#161616] shadow-lg"
          role="menu"
        >
          <div className="border-b border-[#E0E0E0] bg-[#F4F4F4] p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center bg-[#161616] text-sm font-semibold text-white">
                {initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-[#161616]">
                    {user.name}
                  </p>
                  <span className="shrink-0 bg-[#D0E2FF] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#0043CE]">
                    {formatRole(user.role)}
                  </span>
                </div>
                <p className="truncate text-xs text-[#525252]">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#E0E0E0]">
            {user.role === "admin" ? (
              <Link
                className="block px-4 py-3 text-left transition hover:bg-[#F4F4F4]"
                href="/admin"
                onClick={() => setIsOpen(false)}
                role="menuitem"
              >
                <span className="block text-sm font-semibold text-[#0F62FE]">
                  Admin console
                </span>
                <span className="block text-xs text-[#525252]">
                  Manage users and roles
                </span>
              </Link>
            ) : null}
            {profileMenuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                onClick={() => {
                  setIsOpen(false);
                  onOpenProfile();
                }}
                className="block w-full px-4 py-3 text-left transition hover:bg-[#F4F4F4]"
              >
                <span className="block text-sm font-medium text-[#161616]">
                  {item.label}
                </span>
                <span className="block text-xs text-[#525252]">
                  {item.detail}
                </span>
              </button>
            ))}
          </div>

          <div className="border-t border-[#E0E0E0]">
            <button
              className="flex w-full items-center justify-between bg-[#F4F4F4] px-4 py-3 text-left text-sm font-semibold text-[#161616] transition hover:bg-[#E0E0E0] disabled:opacity-50"
              disabled={isLoggingOut}
              onClick={() => void handleLogout()}
              role="menuitem"
              type="button"
            >
              <span>{isLoggingOut ? "Signing out..." : "Log out"}</span>
              <span className="font-mono text-xs font-normal text-[#525252]">→</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
