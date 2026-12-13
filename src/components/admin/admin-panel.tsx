"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { AuthUser, UserRole } from "@/lib/auth";
import { AdminStats } from "./admin-stats";
import { UserTable } from "./user-table";

export function AdminPanel({
  currentUser,
  initialUsers,
}: {
  currentUser: AuthUser;
  initialUsers: AuthUser[];
}) {
  const router = useRouter();
  const [users, setUsers] = useState<AuthUser[]>(initialUsers);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleRoleChange(userId: string, nextRole: UserRole) {
    setBusyId(userId);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: nextRole }),
      });
      const data = (await response.json()) as { error?: string; user?: AuthUser };
      if (!response.ok || !data.user) {
        setFeedback(data.error ?? "Unable to update role.");
        return;
      }
      setUsers((prev) => prev.map((u) => (u.id === userId ? data.user! : u)));
      setFeedback(`Updated ${data.user.email} to ${nextRole === "admin" ? "Admin" : "End User"}.`);
    } catch {
      setFeedback("Network error while updating user role.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(userId: string, email: string) {
    setBusyId(userId);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/users/${userId}`, { method: "DELETE" });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setFeedback(data.error ?? "Unable to delete user.");
        return;
      }
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      setFeedback(`Removed ${email}.`);
    } catch {
      setFeedback("Network error while deleting user.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#F4F4F4] text-[#161616]">
      <header className="border-b border-[#393939] bg-[#161616] px-4 py-3 text-white sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Workbook AI logo" className="size-7" />
            <span className="text-sm font-semibold">Workbook AI</span>
            <span className="bg-[#262626] px-2.5 py-0.5 text-xs text-[#C6C6C6]">
              Admin Console
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="border border-[#525252] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#262626]"
            >
              Back to dashboard
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="bg-[#0F62FE] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#0353E9]"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-normal text-[#161616]">User & Role Management</h1>
        <p className="mt-1 text-sm text-[#525252]">
          Signed in as {currentUser.name} ({currentUser.email})
        </p>

        <AdminStats users={users} />

        {feedback ? (
          <div className="mt-5 border-l-4 border-[#0F62FE] bg-[#D0E2FF] px-4 py-3 text-sm font-medium text-[#0043CE]">
            {feedback}
          </div>
        ) : null}

        <UserTable
          users={users}
          currentUserId={currentUser.id}
          busyId={busyId}
          onRoleChange={(id, role) => void handleRoleChange(id, role)}
          onDelete={(id, email) => void handleDelete(id, email)}
        />
      </div>
    </main>
  );
}
