import type { AuthUser } from "@/lib/auth";
import { formatRole, getInitials } from "./icons";

export function ProfileContent({ user }: { user: AuthUser }) {
  const initials = getInitials(user.name);
  const roleLabel = formatRole(user.role);

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-[#E0E0E0] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Profile management
          </span>
          <h1 className="mt-3 max-w-2xl text-2xl font-normal leading-tight text-[#161616] sm:text-4xl">
            Manage your account, AI memory, and workspace preferences.
          </h1>
        </div>
        <button
          type="button"
          className="h-11 bg-[#0F62FE] px-6 text-sm font-medium text-white transition hover:bg-[#0353E9]"
        >
          Save changes
        </button>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="border border-[#E0E0E0] bg-white p-5">
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center bg-[#161616] text-lg font-semibold text-white">
              {initials}
            </span>
            <div>
              <h2 className="text-xl font-semibold text-[#161616]">{user.name}</h2>
              <p className="mt-0.5 text-sm text-[#525252]">{user.email}</p>
            </div>
          </div>
          <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0]">
            {[
              ["Role", roleLabel],
              ["Plan", "Pro workspace"],
              ["AI memory", "Enabled"],
              [
                "Member since",
                new Date(user.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }),
              ],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="text-[#525252]">{label}</span>
                <span className="font-semibold text-[#161616]">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="border border-[#E0E0E0] bg-white p-5">
            <h2 className="text-base font-semibold text-[#161616]">Personal details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-xs font-medium text-[#525252]">
                Full name
                <input
                  className="h-11 border-b border-[#8D8D8D] bg-[#F4F4F4] px-4 text-sm text-[#161616] outline-none focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F62FE]"
                  defaultValue={user.name}
                />
              </label>
              <label className="grid gap-1.5 text-xs font-medium text-[#525252]">
                Email
                <input
                  className="h-11 border-b border-[#8D8D8D] bg-[#F4F4F4] px-4 text-sm text-[#161616] outline-none focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F62FE]"
                  defaultValue={user.email}
                  type="email"
                />
              </label>
            </div>
          </div>

          <div className="border border-[#E0E0E0] bg-white p-5">
            <h2 className="text-base font-semibold text-[#161616]">AI preferences</h2>
            <div className="mt-4 divide-y divide-[#E0E0E0] border border-[#E0E0E0]">
              {[
                "Remember finance and workout preferences",
                "Suggest daily plans automatically",
                "Show proactive deadline warnings",
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center justify-between px-4 py-3 text-sm font-medium text-[#161616]"
                >
                  <span>{item}</span>
                  <input className="size-4 accent-[#0F62FE]" defaultChecked type="checkbox" />
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
