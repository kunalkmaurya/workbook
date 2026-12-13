import { NextResponse } from "next/server";
import { getCurrentUser, type UserRole } from "@/lib/auth";
import { query } from "@/lib/db";

const ALLOWED_ROLES = new Set<UserRole>(["admin", "end_user"]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (currentUser.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;
    const body = (await request.json()) as { role?: unknown };
    const nextRole = body.role;

    if (typeof nextRole !== "string" || !ALLOWED_ROLES.has(nextRole as UserRole)) {
      return NextResponse.json({ error: "Invalid role." }, { status: 400 });
    }

    if (id === currentUser.id && nextRole !== "admin") {
      return NextResponse.json(
        { error: "You cannot remove your own admin role." },
        { status: 400 },
      );
    }

    const updated = await query<{
      id: string;
      name: string;
      email: string;
      role: UserRole;
      created_at: Date;
    }>(
      `
        UPDATE users
        SET role = $1, updated_at = NOW()
        WHERE id = $2
        RETURNING id, name, email, role, created_at
      `,
      [nextRole, id],
    );

    if (updated.rows.length === 0) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const row = updated.rows[0];
    return NextResponse.json({
      user: {
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role,
        createdAt: row.created_at.toISOString(),
      },
    });
  } catch (error) {
    console.error("Admin update user error:", error);
    return NextResponse.json(
      { error: "Unable to update user." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (currentUser.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;

    if (id === currentUser.id) {
      return NextResponse.json(
        { error: "You cannot delete your own account." },
        { status: 400 },
      );
    }

    const deleted = await query<{ id: string }>(
      "DELETE FROM users WHERE id = $1 RETURNING id",
      [id],
    );

    if (deleted.rows.length === 0) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Admin delete user error:", error);
    return NextResponse.json(
      { error: "Unable to delete user." },
      { status: 500 },
    );
  }
}
