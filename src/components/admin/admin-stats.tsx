import type { AuthUser } from "@/lib/auth";

export function AdminStats({ users }: { users: AuthUser[] }) {
  const adminCount = users.filter((u) => u.role === "admin").length;
  const endUserCount = users.filter((u) => u.role === "end_user").length;

  const cards = [
    { label: "Total users", value: users.length, accent: "text-[#161616]" },
    { label: "Admins", value: adminCount, accent: "text-[#0F62FE]" },
    { label: "End users", value: endUserCount, accent: "text-[#161616]" },
  ];

  return (
    <section className="mt-6 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] sm:grid-cols-3">
      {cards.map((card) => (
        <div key={card.label} className="bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#525252]">
            {card.label}
          </p>
          <p className={`mt-2.5 font-mono text-3xl font-semibold ${card.accent}`}>
            {card.value}
          </p>
        </div>
      ))}
    </section>
  );
}
