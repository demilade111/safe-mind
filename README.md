# Safe Mind

Culturally-aware mental health support platform for international students. Built as a microservices monorepo.

## Status

**Sprint 0** — project scaffolding. Three services boot and respond to `/health`. No user features yet.

See [docs/](docs/) for the full project plan, sprints, and decisions.

## Stack

- **Language:** TypeScript (Node 20)
- **Services:** Express
- **Database:** PostgreSQL 16
- **Local orchestration:** Docker Compose
- **Repo style:** npm workspaces monorepo

## Services

| Service | Port | Purpose |
|---|---|---|
| `caddy` (gateway) | 3000 | Reverse proxy. Single entry point for the frontend. Config in [caddy/Caddyfile](caddy/Caddyfile). |
| `auth-service` | 3001 | Signup, login, JWT issuance, roles |
| `user-service` | 3002 | Student and counselor profiles, counselor discovery |

PostgreSQL runs in Docker on port 5432.

The gateway uses Caddy because the gateway's job (routing + cross-cutting concerns) is *configuration*, not *code*. Caddy gives us declarative routes, auto-HTTPS when we deploy, and ~15 lines of config instead of a custom Express app to maintain.

## Run locally

```bash
cp .env.example .env
npm install
npm run dev
```

`npm run dev` runs `docker compose up --build` — boots Postgres + all three services with hot reload.

Stop with `Ctrl+C`, then `npm run down` to remove containers.

## Smoke test

After `npm run dev`, in another terminal:

```bash
curl localhost:3000/health           # Caddy gateway
curl localhost:3000/healthz/auth     # proxied to auth-service /health
curl localhost:3000/healthz/user     # proxied to user-service /health
```

All three should return a JSON `{"status":"ok",...}` response. If they do, the gateway is routing correctly and the backend services are alive.

## Project docs

- [docs/PROJECT.md](docs/PROJECT.md) — what we're building and why
- [docs/SPRINT_EXECUTION_PLAN.md](docs/SPRINT_EXECUTION_PLAN.md) — sprint-by-sprint build plan
- [docs/PM_USER_STORIES.md](docs/PM_USER_STORIES.md) — user stories and acceptance criteria
- [docs/DECISION_FRAMEWORK.md](docs/DECISION_FRAMEWORK.md) — why each technology is introduced when it is
- [docs/START_HERE.md](docs/START_HERE.md) — operating guide
