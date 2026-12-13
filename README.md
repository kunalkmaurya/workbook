<p align="center">
  <img src="./public/logo.svg" alt="Workbook AI Logo" width="56" height="56" />
</p>

<h1 align="center">Workbook AI</h1>

<p align="center">
  An AI-powered life management workspace for <strong>Finance</strong>, <strong>Gym</strong>, <strong>Work</strong>, and <strong>Todos</strong> — built with <strong>Next.js 16</strong>, <strong>PostgreSQL</strong>, and the <strong>IBM Carbon Design System</strong>.
</p>

---

## Screenshots

### Landing Page
![Workbook AI Landing Page](./docs/screenshots/landing.png)

### Command Center Dashboard
![Workbook AI Dashboard](./docs/screenshots/dashboard.png)

### Authentication & Admin Console
| Sign In | Admin Console |
| --- | --- |
| ![Login](./docs/screenshots/login.png) | ![Admin Console](./docs/screenshots/admin.png) |

---

## Key Features

- **IBM Carbon Design System UI:** Built with Carbon Gray 10 (`#F4F4F4`) & Gray 100 (`#161616`) surfaces, Carbon Blue 60 (`#0F62FE`) actions, `1px` grid tiles, sharp geometry, and a persistent Carbon UI Shell.
- **Full Authentication & RBAC (PostgreSQL):**
  - Two roles: `admin` and `end_user`.
  - Passwords hashed with Node's `crypto.scryptSync` and verified with `timingSafeEqual`.
  - Persistent `httpOnly` cookie-backed sessions (`sessions` table in PostgreSQL, 7-day TTL).
  - Optimistic route protection in Next.js 16 `src/proxy.ts` + server-side enforcement via `requireAuth()` and `requireAdmin()`.
- **Dedicated Workspace Pages:**
  - `/dashboard` — Command Center
  - `/dashboard/finance` (+ `/budgets`, `/transactions`, `/subscriptions`, `/savings`, `/insights`)
  - `/dashboard/gym` (+ `/workouts`, `/nutrition`, `/recovery`, `/progress`, `/coach`)
  - `/dashboard/work` (+ `/projects`, `/meetings`, `/deadlines`, `/notes`, `/assistant`)
  - `/dashboard/todos` (+ `/inbox`, `/errands`, `/home`, `/waiting`, `/sorting`)
  - `/dashboard/ai-planner`, `/dashboard/common-ai`, `/dashboard/daily-brief`, `/dashboard/profile`
  - `/admin` — Admin-only User & Role Management Console (promote/demote roles, remove users).

---

## Tech Stack

- **Framework:** Next.js `16.2.6` (App Router, Turbopack, `proxy.ts`)
- **UI & Styling:** React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, IBM Carbon Design System
- **Database:** PostgreSQL `16` (`postgres:16-alpine` via Docker) + `pg`
- **Auth:** `httpOnly` DB-backed sessions + `crypto.scryptSync`

---

## Getting Started

### 1. Start PostgreSQL with Docker

Using Docker Compose:
```bash
docker compose up -d
```

Or with `docker run`:
```bash
docker run -d \
  --name workbook-postgres \
  -e POSTGRES_USER=workbook \
  -e POSTGRES_PASSWORD=workbook_dev_pass \
  -e POSTGRES_DB=workbook \
  -p 5432:5432 \
  -v workbook_pgdata:/var/lib/postgresql/data \
  postgres:16-alpine
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update values as needed:

```bash
cp .env.example .env
```

`src/lib/db.ts` automatically creates the `users` and `sessions` tables on first query and seeds the initial `admin` and `end_user` accounts from `SEED_ADMIN_*` / `SEED_USER_*` in `.env` when the `users` table is empty.

### 3. Install Dependencies & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

---

## Project Conventions

See [AGENTS.md](./AGENTS.md) for project rules:
- Follow **IBM Carbon Design System** (`https://carbondesignsystem.com/`).
- Keep every React component file at **150 lines or fewer**.
- Never commit `.env` or real secrets.
