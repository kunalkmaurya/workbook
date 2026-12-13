"use client";

import type { AuthUser, UserRole } from "@/lib/auth";

export function UserTable({
  users,
  currentUserId,
  busyId,
  onRoleChange,
  onDelete,
}: {
  users: AuthUser[];
  currentUserId: string;
  busyId: string | null;
  onRoleChange: (userId: string, nextRole: UserRole) => void;
  onDelete: (userId: string, email: string) => void;
}) {
  return (
    <section className="mt-6 overflow-hidden border border-[#E0E0E0] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E0E0E0] bg-[#E0E0E0] text-xs font-semibold text-[#161616]">
            <tr>
              <th className="px-5 py-3.5">User</th>
              <th className="px-5 py-3.5">Role</th>
              <th className="px-5 py-3.5">Joined</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E0E0E0]">
            {users.map((user) => {
              const isSelf = user.id === currentUserId;
              const isBusy = busyId === user.id;

              return (
                <tr key={user.id} className="hover:bg-[#E8E8E8]/50">
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-[#161616]">
                      {user.name}
                      {isSelf ? (
                        <span className="ml-2 bg-[#D0E2FF] px-2 py-0.5 text-xs font-medium text-[#0043CE]">
                          You
                        </span>
                      ) : null}
                    </p>
                    <p className="text-xs text-[#525252]">{user.email}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <select
                      aria-label={`Role for ${user.email}`}
                      disabled={isSelf || isBusy}
                      value={user.role}
                      onChange={(event) =>
                        onRoleChange(user.id, event.target.value as UserRole)
                      }
                      className="h-9 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-xs font-medium text-[#161616] outline-none focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F62FE] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <option value="end_user">End User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-[#525252]">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      disabled={isSelf || isBusy}
                      onClick={() => onDelete(user.id, user.email)}
                      className="border border-[#E0E0E0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#525252] transition hover:border-[#DA1E28] hover:bg-[#FFF1F1] hover:text-[#A2191F] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
