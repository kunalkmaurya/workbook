"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AuthUser } from "@/lib/auth";
import { getInitials, SidebarToggleIcon } from "./icons";
import { NavIcon } from "./nav-icons";
import type { DashboardView } from "./types";

export function Sidebar({
  user,
  view,
  isCollapsed,
  onToggle,
}: {
  user: AuthUser;
  view: DashboardView;
  isCollapsed: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();
  const initials = getInitials(user.name);

  return (
    <aside
      className={`flex min-h-0 shrink-0 flex-col overflow-y-auto border-b border-[#E0E0E0] bg-white transition-all duration-300 md:border-r md:border-b-0 ${
        isCollapsed ? "w-full md:w-16" : "w-full md:w-64"
      }`}
    >
      <div className="border-b border-[#E0E0E0] p-3">
        <div className="flex items-center justify-between gap-2">
          <div className={isCollapsed ? "sr-only" : ""}>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              Navigation
            </p>
            <h2 className="mt-0.5 text-base font-semibold text-[#161616]">
              {view.sidebarTitle}
            </h2>
          </div>
          <button
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="grid size-8 shrink-0 place-items-center bg-[#F4F4F4] text-[#161616] transition hover:bg-[#E0E0E0]"
            onClick={onToggle}
            type="button"
          >
            <SidebarToggleIcon isCollapsed={isCollapsed} />
          </button>
        </div>
        <p className={`mt-2 text-xs leading-5 text-[#525252] ${isCollapsed ? "sr-only" : ""}`}>
          {view.sidebarBrief}
        </p>
      </div>

      <nav className="mt-2 grid">
        {view.navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={isCollapsed ? `${item.label} (${item.count})` : undefined}
              className={`flex items-center border-l-4 text-sm transition ${
                isCollapsed ? "justify-center px-2 py-2.5" : "justify-between px-4 py-2.5"
              } ${
                isActive
                  ? "border-[#0F62FE] bg-[#E8E8E8] font-semibold text-[#161616]"
                  : "border-transparent text-[#525252] hover:bg-[#F4F4F4] hover:text-[#161616]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <NavIcon href={item.href} />
                {!isCollapsed ? <span>{item.label}</span> : null}
              </span>
              <span className={isCollapsed ? "sr-only" : "font-mono text-xs text-[#525252]"}>
                {item.count}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-[#E0E0E0]">
        {user.role === "admin" ? (
          <Link
            href="/admin"
            title={isCollapsed ? "Admin console" : undefined}
            className={`flex items-center border-b border-[#E0E0E0] text-sm font-semibold text-[#0F62FE] transition hover:bg-[#F4F4F4] ${
              isCollapsed ? "justify-center px-2 py-3" : "justify-between px-4 py-3"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <NavIcon href="/dashboard/admin" />
              {!isCollapsed ? <span>Admin console</span> : null}
            </span>
            <span className={isCollapsed ? "sr-only" : "font-mono text-xs"}>→</span>
          </Link>
        ) : null}

        <Link
          href="/dashboard/common-ai"
          title={isCollapsed ? "Common AI" : undefined}
          className={`flex w-full items-center border-b border-[#E0E0E0] border-l-4 text-sm transition ${
            pathname === "/dashboard/common-ai"
              ? "border-l-[#0F62FE] bg-[#E8E8E8] font-semibold text-[#161616]"
              : "border-l-transparent text-[#525252] hover:bg-[#F4F4F4] hover:text-[#161616]"
          } ${isCollapsed ? "justify-center px-2 py-3" : "justify-between px-4 py-3"}`}
        >
          <span className="flex items-center gap-2.5">
            <NavIcon href="/dashboard/common-ai" />
            {!isCollapsed ? <span>Common AI</span> : null}
          </span>
          <span className={isCollapsed ? "sr-only" : "text-xs text-[#0F62FE]"}>Ask</span>
        </Link>

        <Link
          href="/dashboard/profile"
          title={isCollapsed ? "Profile" : undefined}
          className={`flex w-full items-center border-b border-[#E0E0E0] border-l-4 text-sm transition ${
            pathname === "/dashboard/profile"
              ? "border-l-[#0F62FE] bg-[#E8E8E8] font-semibold text-[#161616]"
              : "border-l-transparent text-[#525252] hover:bg-[#F4F4F4] hover:text-[#161616]"
          } ${isCollapsed ? "justify-center px-2 py-3" : "justify-between px-4 py-3"}`}
        >
          <span className="flex items-center gap-2.5">
            <NavIcon href="/dashboard/profile" />
            {!isCollapsed ? <span>Profile</span> : null}
          </span>
          <span className={isCollapsed ? "sr-only" : "font-mono text-xs"}>{initials}</span>
        </Link>

        <Link
          href="/dashboard/daily-brief"
          title={isCollapsed ? "Daily brief" : undefined}
          className={`block w-full bg-[#161616] text-left text-white transition hover:bg-[#262626] ${
            isCollapsed ? "p-3 text-center" : "p-4"
          }`}
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#78A9FF]">
            {isCollapsed ? "DB" : "Daily brief"}
          </p>
          <p className={`mt-1 text-xs font-medium text-[#F4F4F4] ${isCollapsed ? "sr-only" : ""}`}>
            Open today&apos;s briefing →
          </p>
        </Link>
      </div>
    </aside>
  );
}
