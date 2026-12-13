import { AdminPanel } from "@/components/admin";
import { requireAdmin, type AuthUser, type UserRole } from "@/lib/auth";
import { query } from "@/lib/db";

export default async function AdminPage() {
  const adminUser = await requireAdmin();

  const result = await query<{
    id: string;
    name: string;
    email: string;
    role: UserRole;
    created_at: Date;
  }>(
    `
      SELECT id, name, email, role, created_at
      FROM users
      ORDER BY created_at DESC
    `,
  );

  const users: AuthUser[] = result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at.toISOString(),
  }));

  return <AdminPanel currentUser={adminUser} initialUsers={users} />;
}
