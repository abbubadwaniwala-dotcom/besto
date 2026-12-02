# Besto Monorepo

A pnpm + Turborepo workspace containing:

- `apps/web` — React 19 + Vite + Tailwind CSS
- `apps/admin` — React 19 + Vite admin console, backed by React Query and the Nest API
- `apps/app` — React Native + Expo + NativeWind
- `apps/api` — NestJS
- `packages/state` — shared Zustand state
- `packages/ui` — shared React web UI
- `packages/ui-native` — shared React Native UI
- `packages/theme` — shared design tokens
- `packages/database` — Drizzle ORM + PostgreSQL

## Setup

```bash
cp .env.example .env
pnpm install
pnpm dev
```

Run PostgreSQL and set `DATABASE_URL` and `VITE_API_URL`, then migrate the Drizzle schema and seed the demo directory:

```bash
pnpm db:generate
pnpm db:migrate
pnpm --filter @besto/api seed
```

The API exposes `GET /` for health, `GET /api/admin/summary`, `GET /api/categories`, `GET /api/stores` (with `q`, `category`, `limit`, and `offset` filters), `GET /api/stores/:id`, `POST /api/users/sync`, `GET /api/users/:id`, and `PATCH /api/users/:id/preferences`.

### Google sign-in for the web app

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`. In Supabase,
enable Google under **Authentication → Providers**, configure its Google OAuth
client, and add the web app URL (for example `http://localhost:4173/login`) to
the Supabase redirect URL allow list. Add your deployed `/login` URL there too.

## Applications

- Web: <http://localhost:5173>
- Admin console: <http://localhost:4174>
- API: <http://localhost:3001>
- Expo: run `pnpm --filter @besto/app dev`
