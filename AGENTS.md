# Safe Mind — Project Memory

Culturally-aware mental health support platform for international students. TypeScript microservices monorepo.

## What Safe Mind Actually Is

Safe Mind is NOT a counselor directory. It is a peer support + wellness platform for international students. The #1 differentiator is cultural peer matching — connecting a new international student with a peer mentor from their home country who has already been through it.

**P0 Features (MVP — must ship first):**
1. Cultural peer matching — rule-based: home country (40%), university (20%), program type (20%), arrival year (20%)
2. Anonymous safe chat — encrypted, display name only, no real name required
3. Daily mood check-in — 30 second emoji-based tracker
4. One-tap crisis button — detects location, shows local crisis line

**Phase 2 Features (after MVP):**
5. Licensed counselor booking — browse and book multicultural counselors
6. University admin dashboard — anonymized wellness trend data

**Phase 3 Features:**
7. Country-specific community forums — "Nigerian students in Vancouver"
8. AI-assisted moderation — for community safety

## Workflow

- When Demi says **"next task"** → write code immediately
- When Demi says **"next epic"** → discuss and design before writing code
- No comments in code — ever
- No "Co-Authored-By: Codex" in commits
- Always explain code after writing it

## Stack

- **Language:** TypeScript (Node 20)
- **Framework:** Express
- **Database:** PostgreSQL 16 via Drizzle ORM
- **Gateway:** Caddy reverse proxy
- **Auth:** JWT (15min expiry), bcrypt (cost 12)
- **Real-time:** Socket.io (messaging service)
- **Orchestration:** Docker Compose (OrbStack on Mac)
- **Package manager:** npm workspaces monorepo
- **Repo:** https://github.com/demilade111/safe-mind

## Monorepo Structure

```
safe-mind/
├── caddy/                  ← API gateway config
│   └── Caddyfile
├── db/
│   └── init.sql            ← pre-creates shared enums + drizzle schema on first boot
├── docker/
│   └── service.Dockerfile  ← one multi-stage Dockerfile for every service (ARG SERVICE; dev, typecheck, prod)
├── shared/
│   ├── http/               ← @safe-mind/http (createApp, startServer, validate, errors, health)
│   ├── verifyToken/        ← @safe-mind/verify-token (JWT middleware, used by all services)
│   ├── db/                 ← @safe-mind/db (withRetry helper for DB connections)
│   ├── logger/             ← @safe-mind/logger (pretty in dev, JSON in production)
│   ├── cors/  rateLimiter/ ← CORS config and Redis-backed rate limits
│   └── events/  kafka/     ← RabbitMQ and Kafka helpers
├── auth-service/           ← port 3001
├── user-service/           ← port 3002
├── booking-service/        ← port 3003 (Phase 2 feature — built early)
├── matching-service/       ← port 3004 (Sprint 4 — peer matching)
├── messaging-service/      ← port 3005 (Sprint 5 — anonymous chat)
├── wellness-service/       ← port 3006 (Sprint 6 — mood check-in)
├── community-service/      ← port 3007 (Sprint 7 — forums)
├── moderation-service/     ← port 3008 (Sprint 8 — AI moderation)
├── notification-service/   ← port 3009 (Sprint 9 — notifications, analytics)
├── frontend/               ← React + Vite + TypeScript
└── docker-compose.yml
```

## Service Structure (each service follows this pattern)

```
src/
├── db/
│   ├── index.ts        ← pool + runMigrations()
│   └── schema.ts       ← Drizzle table definitions + inferred types
├── validators/         ← Zod schemas + inferred types
├── services/           ← business logic, no HTTP
├── controllers/        ← req/res handling, calls service
├── routes/             ← maps paths to controllers
├── errors/
│   └── AppError.ts     ← re-exports AppError from @safe-mind/http
└── index.ts            ← createApp + startServer, calls withRetry(runMigrations)
```

Routes declare validation with `validate({ body, query, params })` and `uuidParams(...)`. Controllers are `asyncHandler` one-liners that read the user with `currentUser(req)`. Never send error responses by hand: throw `AppError` and let the shared error handler map it.

## API Routes

### Gateway (Caddy :3000)
| Path prefix | Routes to |
|---|---|
| `/api/auth/*` | auth-service:3001 |
| `/api/users/*` | user-service:3002 |
| `/api/bookings/*` | booking-service:3003 |
| `/api/matching/*` | matching-service:3004 |
| `/api/messages/*` | messaging-service:3005 |
| `/api/wellness/*` | wellness-service:3006 |
| `/api/community/*` | community-service:3007 |
| `/api/moderation/*` | moderation-service:3008 |
| `/api/notifications/*` | notification-service:3009 |
| `/socket.io/*` | messaging-service:3005 |

### auth-service
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | — | Create account, returns JWT |
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/auth/me` | ✅ | Returns own user from token |

### user-service
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/users/profile` | ✅ | Create profile |
| GET | `/api/users/profile` | ✅ | Get own profile |
| GET | `/api/users/profile/:id` | — | Get profile by userId |
| PATCH | `/api/users/profile` | ✅ | Update own profile |
| DELETE | `/api/users/profile` | ✅ | Delete own profile |
| GET | `/api/users/counselors` | — | List counselors |

### matching-service (Sprint 4)
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/matching/find` | ✅ | Find peer mentor match for student |
| GET | `/api/matching/my-match` | ✅ | Get current match |
| POST | `/api/matching/skip` | ✅ | Skip match, request new one |
| POST | `/api/matching/accept` | ✅ | Accept match |
| GET | `/api/matching/mentors` | ✅ | Mentors ranked by match score |
| POST | `/api/matching/select/:mentorId` | ✅ | Request a specific mentor |
| GET | `/api/matching/incoming` | ✅ | Mentor's pending requests |
| PATCH | `/api/matching/:matchId/respond` | ✅ | Mentor accepts or declines |
| POST | `/api/matching/:matchId/end` | ✅ | Either side cancels or ends a match |

### messaging-service (Sprint 5)
| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/messages/rooms` | ✅ | Get student's chat rooms |
| GET | `/api/messages/rooms/:roomId` | ✅ | Get messages in a room |
| Socket.io | `message:send` | ✅ | Send message to room |
| Socket.io | `message:received` | ✅ | Receive message in room |

Messages are encrypted at rest with AES-256-GCM (`messaging-service/src/lib/crypto.ts`, key from `MESSAGE_ENCRYPTION_KEY`). Socket payloads are validated with Zod (max 2000 chars). `message.sent` events carry no message content.

### wellness-service (Sprint 6)
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/wellness/checkin` | ✅ | Submit daily mood check-in |
| GET | `/api/wellness/history?limit=` | ✅ | Get mood history (default 30, max 90) |
| GET | `/api/wellness/crisis-lines` | — | Get crisis lines by country |
| GET | `/api/wellness/admin/trends` | ✅ admin | Anonymized daily mood averages |

### notification-service
| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/notifications/` | ✅ | Own notifications |
| GET | `/api/notifications/unread` | ✅ | Unread count |
| PATCH | `/api/notifications/read-all` | ✅ | Mark all as read |
| PATCH | `/api/notifications/:id/read` | ✅ | Mark one as read |
| GET | `/api/notifications/analytics/summary` | ✅ admin | Platform activity from Kafka |

### booking-service (Phase 2)
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/bookings/:counselorId` | ✅ | Book session with counselor |
| GET | `/api/bookings` | ✅ | Get own bookings |
| PATCH | `/api/bookings/:bookingId` | ✅ | Update booking status |
| DELETE | `/api/bookings/:bookingId` | ✅ | Cancel booking |

## Database Schema

### auth-service — `users`
| Column | Type |
|---|---|
| id | uuid PK |
| email | varchar(255) unique |
| password_hash | varchar(255) |
| role | enum(student, peer_mentor, counselor, admin) |
| created_at | timestamptz |
| updated_at | timestamptz |

### user-service — `profiles`
| Column | Type |
|---|---|
| id | uuid PK |
| user_id | uuid unique |
| role | enum(student, peer_mentor, counselor, admin) |
| full_name | varchar(255) |
| display_name | varchar(100) nullable (for anonymous chat) |
| home_country | varchar(100) |
| host_university | varchar(255) |
| program_type | enum(undergraduate, postgraduate, phd) |
| arrival_year | integer |
| languages | text[] |
| bio | text nullable |
| is_available_as_mentor | boolean default false |
| specialties | text[] nullable (counselor only) |
| years_of_experience | integer nullable (counselor only) |
| created_at | timestamptz |
| updated_at | timestamptz |

### matching-service — `matches`
| Column | Type |
|---|---|
| id | uuid PK |
| student_id | uuid |
| mentor_id | uuid |
| match_score | decimal |
| status | enum(pending, accepted, skipped, ended) |
| matched_at | timestamptz |
| created_at | timestamptz |

### messaging-service — `rooms` + `messages`
| Column | Type |
|---|---|
| room id | uuid PK |
| match_id | uuid FK |
| created_at | timestamptz |

| Column | Type |
|---|---|
| message id | uuid PK |
| room_id | uuid FK |
| sender_id | uuid |
| content | text (AES-256-GCM, `enc:v1:` prefix) |
| created_at | timestamptz |

### wellness-service — `checkins`
| Column | Type |
|---|---|
| id | uuid PK |
| user_id | uuid |
| mood_score | integer (1-5) |
| note | text nullable |
| checked_in_at | timestamptz |

### booking-service — `bookings` (Phase 2)
| Column | Type |
|---|---|
| id | uuid PK |
| student_id | uuid |
| counselor_id | uuid |
| status | enum(pending, confirmed, rejected, cancelled) |
| scheduled_at | timestamptz |
| created_at | timestamptz |
| updated_at | timestamptz |

## Shared Packages

### @safe-mind/verify-token (`shared/verifyToken/src/index.ts`)
Exports: `verifyToken` (Express middleware), `verifyJwt` (plain function), `TokenPayload`, `AuthRequest`

### @safe-mind/db (`shared/db/src/index.ts`)
Exports: `withRetry(fn, retries, delayMs)` — retries async DB operations on failure

### @safe-mind/http (`shared/http/src/index.ts`)
Exports: `createApp`, `startServer` (graceful SIGTERM shutdown), `asyncHandler`, `validate`, `uuidParams`, `AppError`, `errorHandler`, `notFoundHandler`. Every service gets `/health` (liveness) and `/ready` (runs the service's `ready` check, usually `SELECT 1`).

## Local Docs

All docs live at `/Users/dez/Desktop/Safe Mind/docs/` — gitignored, local only.

**Always read the relevant doc before making decisions. Do not guess.**

| Doc | When to read it |
|---|---|
| `PROJECT.md` | What Safe Mind is, who it's for, why it exists |
| `Safemind_PRD.docx` | The real product requirements — source of truth |
| `FEATURES.md` | Full feature list — check before adding anything new |
| `EPICS_AND_SPRINTS.md` | Epic breakdown — what belongs in which sprint |
| `SPRINT_EXECUTION_PLAN.md` | Sprint-by-sprint plan — check before starting any sprint |
| `ARCHITECTURE.md` | System design decisions — read before any structural change |
| `DECISION_FRAMEWORK.md` | Why each technology was chosen |
| `DEVOPS.md` | Infrastructure, deployment, Docker decisions |
| `SOFTWARE_ENGINEER_CRACK_PLAN.md` | Full senior engineer learning roadmap |

## Key Decisions

- **Caddy** over Express gateway — config not code, gateway owns no domain logic
- **Drizzle** over Prisma — thin ORM, real SQL, full TypeScript types
- **JWT** over sessions — stateless, works across all microservices without shared state
- **Peer matching over counselor matching** — PRD confirms peer matching is P0, counselor booking is Phase 2
- **display_name on profile** — supports anonymous chat without exposing real name
- **Rule-based matching first** — home country 40%, university 20%, program 20%, arrival year 20% — AI matching is Phase 3
- **db/init.sql** — pre-creates shared Postgres enums to prevent migration race condition
- **auth-service healthcheck** — sequential migrations across services

## Running Locally

```bash
cp .env.example .env
npm install
docker compose up --build
```

Smoke test (`/healthz/<name>` is rewritten by Caddy to that service's `/ready`):
```bash
curl localhost:3000/health
curl localhost:3000/healthz/auth
curl localhost:3000/healthz/user
curl localhost:3000/healthz/booking
```

## CI/CD

`.github/workflows/ci.yml` runs five jobs: `backend` (typecheck + tests), `frontend` (lint, test, build), `infra` (compose config + `caddy validate`), `images` (builds all 9 services and the frontend at the `prod` target, pushes to Docker Hub on master when `DOCKERHUB_USERNAME`/`DOCKERHUB_TOKEN` are set) and `smoke` (`docker compose up --wait`, then signup → profile → check-in through the gateway).

## Docs

`README.md` (overview, setup, roadmap) and `ARCHITECTURE.md` (design and flows). Keep them in sync with the code when behaviour changes.

## Sprints

- **Sprint 0** ✅ — scaffolding, Caddy gateway, Docker Compose
- **Sprint 1** ✅ — auth (signup, login, JWT)
- **Sprint 2** ✅ — user profiles
- **Sprint 3** ✅ — booking service (Phase 2 feature, built early)
- **Sprint 4** ✅ — matching-service (peer mentor matching algorithm)
- **Sprint 5** ✅ — messaging-service (anonymous real-time chat, Socket.io, encryption at rest)
- **Sprint 6** ✅ — wellness-service (mood check-in, insights page, crisis button data)
- **Sprint 7** ✅ — community-service (country-specific forums)
- **Sprint 8** ✅ — moderation-service (AI safety for community)
- **Sprint 9** ✅ — notifications + RabbitMQ, notifications inbox
- **Sprint 10** ✅ — DevOps, CI/CD, health checks, structured logs, unit tests
- **Sprint 11** 🟡 — Redis rate limiting and match cache done; load testing and production deployment remain
- **Sprint 12** 🟡 — Kafka check-in analytics, README and architecture doc done; production deployment remains

## Testing

`npm test` runs every workspace's `test/*.test.ts` with `node --import tsx --test` (53 tests, frontend included). Keep business rules in pure modules (e.g. `matching-service/src/services/score.ts`, `wellness-service/src/data/crisisLines.ts`) so they can be tested without a database.

## Frontend Conventions

- Layers: `src/app` (App, router) → `src/layout` (AppShell, nav) → `src/features/*` → `src/shared` (`lib`, `ui`). Lower layers never import higher ones.
- Import with the `@/` alias. Other code imports a feature only through its `index.ts` barrel.
- Each feature keeps `api/`, `hooks/`, `components/`, `pages/` and `types.ts` as needed. Pages are lazy-loaded in `app/router.tsx`.
- Authenticated pages wrap their content in `@/layout/AppShell` (sidebar on desktop, top bar + bottom tab bar + "More" sheet on mobile)
- Auth state is `checking | authenticated | anonymous` in `features/auth/store/authStore.ts`; guard routes with `ProtectedRoute`, `RoleProtectedRoute` and `PublicOnlyRoute`.
- API base URL comes from `VITE_API_URL` via `shared/lib/config.ts`
- Mood scale and analytics helpers live in `features/wellness/utils/mood.ts`
- Profile option lists live in `shared/lib/profileOptions.ts`
- Crisis help lives in `features/crisis` (time-zone country detection in `lib/location.ts`)
- Copy uses sentence case; section labels use the `.section-label` class. Prefer real photography over gradients and emoji decoration.
