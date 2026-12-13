import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { query } from "@/lib/db";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (currentUser.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const result = await query<{
      id: string;
      name: string;
      email: string;
      role: "admin" | "end_user";
      created_at: Date;
    }>(
      `
        SELECT id, name, email, role, created_at
        FROM users
        ORDER BY created_at DESC
      `,
    );

    return NextResponse.json({
      users: result.rows.map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role,
        createdAt: row.created_at.toISOString(),
      })),
    });
  } catch (error) {
    console.error("Admin list users error:", error);
    return NextResponse.json(
      { error: "Unable to load users." },
      { status: 500 },
    );
  }
}
