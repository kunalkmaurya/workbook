import { Pool, type QueryResult, type QueryResultRow } from "pg";
import { hashPassword } from "./password";

const globalForDb = globalThis as unknown as {
  __workbookPool?: Pool;
  __workbookSchemaPromise?: Promise<void>;
};

function normalizeConnectionString(raw: string): string {
  const trimmed = raw.trim();
  const withoutPsql = trimmed.startsWith("psql ")
    ? trimmed.slice(5).trim()
    : trimmed;
  return withoutPsql.replace(/^['"]|['"]$/g, "");
}

function getPool(): Pool {
  if (!globalForDb.__workbookPool) {
    const rawUrl = process.env.DATABASE_URL;
    if (!rawUrl) {
      throw new Error("DATABASE_URL environment variable is not set.");
    }
    const connectionString = normalizeConnectionString(rawUrl);
    const useSsl =
      connectionString.includes("neon.tech") ||
      connectionString.includes("sslmode=require");

    globalForDb.__workbookPool = new Pool({
      connectionString,
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    });
  }
  return globalForDb.__workbookPool;
}

async function initializeSchema(pool: Pool): Promise<void> {
  await pool.query(`
    CREATE EXTENSION IF NOT EXISTS pgcrypto;

    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'end_user' CHECK (role IN ('admin', 'end_user')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

    CREATE TABLE IF NOT EXISTS finance_budgets (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      category TEXT NOT NULL,
      monthly_limit NUMERIC(12, 2) NOT NULL CHECK (monthly_limit >= 0),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, category)
    );

    CREATE TABLE IF NOT EXISTS finance_transactions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      amount NUMERIC(12, 2) NOT NULL CHECK (amount >= 0),
      type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
      category TEXT NOT NULL,
      occurred_on DATE NOT NULL DEFAULT CURRENT_DATE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS finance_subscriptions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      amount NUMERIC(12, 2) NOT NULL CHECK (amount >= 0),
      billing_cycle TEXT NOT NULL CHECK (billing_cycle IN ('monthly', 'yearly')),
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'cancelled')),
      next_billing_date DATE NOT NULL DEFAULT CURRENT_DATE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS finance_savings_goals (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      target_amount NUMERIC(12, 2) NOT NULL CHECK (target_amount > 0),
      current_amount NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (current_amount >= 0),
      target_date DATE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_fin_tx_user ON finance_transactions(user_id, occurred_on DESC);
    CREATE INDEX IF NOT EXISTS idx_fin_budgets_user ON finance_budgets(user_id);
    CREATE INDEX IF NOT EXISTS idx_fin_subs_user ON finance_subscriptions(user_id);
    CREATE INDEX IF NOT EXISTS idx_fin_goals_user ON finance_savings_goals(user_id);

    CREATE TABLE IF NOT EXISTS gym_workouts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      exercise_name TEXT NOT NULL,
      muscle_group TEXT NOT NULL,
      sets_reps TEXT NOT NULL,
      load_kg NUMERIC(6, 1) NOT NULL DEFAULT 0 CHECK (load_kg >= 0),
      day_label TEXT NOT NULL DEFAULT 'Today',
      done BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gym_nutrition_logs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      meal_name TEXT NOT NULL,
      calories INT NOT NULL CHECK (calories >= 0),
      protein_g INT NOT NULL CHECK (protein_g >= 0),
      carbs_g INT NOT NULL DEFAULT 0 CHECK (carbs_g >= 0),
      fat_g INT NOT NULL DEFAULT 0 CHECK (fat_g >= 0),
      logged_on DATE NOT NULL DEFAULT CURRENT_DATE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gym_recovery_logs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      sleep_hours NUMERIC(4, 1) NOT NULL CHECK (sleep_hours >= 0 AND sleep_hours <= 24),
      soreness INT NOT NULL CHECK (soreness >= 1 AND soreness <= 10),
      readiness_pct INT NOT NULL CHECK (readiness_pct >= 0 AND readiness_pct <= 100),
      notes TEXT NOT NULL DEFAULT '',
      logged_on DATE NOT NULL DEFAULT CURRENT_DATE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gym_progress_prs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      exercise_name TEXT NOT NULL,
      current_kg NUMERIC(6, 1) NOT NULL CHECK (current_kg >= 0),
      target_kg NUMERIC(6, 1) NOT NULL CHECK (target_kg > 0),
      reps INT NOT NULL DEFAULT 5 CHECK (reps >= 1),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_gym_workouts_user ON gym_workouts(user_id);
    CREATE INDEX IF NOT EXISTS idx_gym_nutrition_user ON gym_nutrition_logs(user_id, logged_on DESC);
    CREATE INDEX IF NOT EXISTS idx_gym_recovery_user ON gym_recovery_logs(user_id, logged_on DESC);
    CREATE INDEX IF NOT EXISTS idx_gym_prs_user ON gym_progress_prs(user_id);

    CREATE TABLE IF NOT EXISTS work_projects (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'in_review', 'completed')),
      priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS work_meetings (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      time_slot TEXT NOT NULL,
      attendees TEXT NOT NULL DEFAULT '',
      prep_done BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS work_deadlines (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      project_name TEXT NOT NULL DEFAULT 'General',
      due_date DATE NOT NULL DEFAULT CURRENT_DATE,
      completed BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS work_notes (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      tag TEXT NOT NULL DEFAULT 'General',
      content TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_work_projects_user ON work_projects(user_id);
    CREATE INDEX IF NOT EXISTS idx_work_meetings_user ON work_meetings(user_id);
    CREATE INDEX IF NOT EXISTS idx_work_deadlines_user ON work_deadlines(user_id, due_date ASC);
    CREATE INDEX IF NOT EXISTS idx_work_notes_user ON work_notes(user_id, created_at DESC);

    CREATE TABLE IF NOT EXISTS todo_items (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      bucket TEXT NOT NULL DEFAULT 'inbox' CHECK (bucket IN ('today', 'inbox', 'errands', 'home', 'waiting')),
      priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
      done BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_todo_items_user ON todo_items(user_id, created_at DESC);
  `);

  const countResult = await pool.query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM users",
  );
  const existingCount = Number(countResult.rows[0]?.count ?? "0");

  if (existingCount === 0) {
    const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
    const adminPassword = process.env.SEED_ADMIN_PASSWORD;
    const userEmail = process.env.SEED_USER_EMAIL?.trim().toLowerCase();
    const userPassword = process.env.SEED_USER_PASSWORD;

    if (adminEmail && adminPassword) {
      await pool.query(
        `
          INSERT INTO users (name, email, password_hash, role)
          VALUES ($1, $2, $3, 'admin')
          ON CONFLICT (email) DO NOTHING
        `,
        ["Kunal Admin", adminEmail, hashPassword(adminPassword)],
      );
    }

    if (userEmail && userPassword) {
      await pool.query(
        `
          INSERT INTO users (name, email, password_hash, role)
          VALUES ($1, $2, $3, 'end_user')
          ON CONFLICT (email) DO NOTHING
        `,
        ["Alex Member", userEmail, hashPassword(userPassword)],
      );
    }
  }
}

export async function ensureSchema(): Promise<void> {
  const pool = getPool();
  if (!globalForDb.__workbookSchemaPromise) {
    globalForDb.__workbookSchemaPromise = initializeSchema(pool).catch((err) => {
      globalForDb.__workbookSchemaPromise = undefined;
      throw err;
    });
  }
  await globalForDb.__workbookSchemaPromise;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<QueryResult<T>> {
  await ensureSchema();
  return getPool().query<T>(text, params);
}
