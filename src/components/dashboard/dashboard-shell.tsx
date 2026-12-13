"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { AuthUser } from "@/lib/auth";
import { AiChatPanel } from "./ai-chat-panel";
import { dashboardViews, workspaceRoutes } from "./data";
import { Sidebar } from "./sidebar";
import { TopBar } from "./top-bar";
import type { Workspace } from "./types";

function resolveWorkspace(pathname: string): Workspace {
  if (pathname.startsWith("/dashboard/finance")) return "Finance";
  if (pathname.startsWith("/dashboard/gym")) return "Gym";
  if (pathname.startsWith("/dashboard/work")) return "Work";
  if (pathname.startsWith("/dashboard/todos")) return "Todos";
  return "All systems";
}

export function DashboardShell({
  user,
  children,
}: {
  user: AuthUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const selectedWorkspace = resolveWorkspace(pathname);
  const activeView = dashboardViews[selectedWorkspace];

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [shouldRenderAiPanel, setShouldRenderAiPanel] = useState(false);

  useEffect(() => {
    if (isAiOpen || !shouldRenderAiPanel) return;
    const timeoutId = window.setTimeout(() => setShouldRenderAiPanel(false), 300);
    return () => window.clearTimeout(timeoutId);
  }, [isAiOpen, shouldRenderAiPanel]);

  function handleAiToggle() {
    if (isAiOpen) {
      setIsAiOpen(false);
      return;
    }
    setShouldRenderAiPanel(true);
    setIsAiOpen(true);
  }

  return (
    <main className="flex h-screen flex-col overflow-hidden bg-[#F4F4F4] text-[#161616]">
      <TopBar
        user={user}
        onOpenProfile={() => router.push("/dashboard/profile")}
        selectedWorkspace={selectedWorkspace}
        onWorkspaceChange={(workspace) => router.push(workspaceRoutes[workspace])}
        isAiOpen={isAiOpen}
        onAiToggle={handleAiToggle}
      />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
        <Sidebar
          user={user}
          view={activeView}
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed((c) => !c)}
        />
        {children}
        {shouldRenderAiPanel ? (
          <AiChatPanel
            isOpen={isAiOpen}
            selectedWorkspace={selectedWorkspace}
            onClose={() => setIsAiOpen(false)}
          />
        ) : null}
      </div>
    </main>
  );
}
