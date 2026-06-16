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
├── shared/
│   ├── verifyToken/        ← @safe-mind/verify-token (JWT middleware, used by all services)
│   └── db/                 ← @safe-mind/db (withRetry helper for DB connections)
├── auth-service/           ← port 3001
├── user-service/           ← port 3002
├── booking-service/        ← port 3003 (Phase 2 feature — built early)
├── matching-service/       ← port 3004 (Sprint 4 — peer matching)
├── messaging-service/      ← port 3005 (Sprint 5 — anonymous chat)
├── wellness-service/       ← port 3006 (Sprint 6 — mood check-in)
├── community-service/      ← port 3007 (Sprint 7 — forums)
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
│   └── AppError.ts     ← domain error with statusCode
└── index.ts            ← express setup, calls withRetry(runMigrations)
```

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
| GET | `/api/users/mentors` | — | List available peer mentors |

### matching-service (Sprint 4)
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/matching/find` | ✅ | Find peer mentor match for student |
| GET | `/api/matching/my-match` | ✅ | Get current match |
| POST | `/api/matching/skip` | ✅ | Skip match, request new one |
| POST | `/api/matching/accept` | ✅ | Accept match |

### messaging-service (Sprint 5)
| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/messages/rooms` | ✅ | Get student's chat rooms |
| GET | `/api/messages/rooms/:roomId` | ✅ | Get messages in a room |
| Socket.io | `message:send` | ✅ | Send message to room |
| Socket.io | `message:received` | ✅ | Receive message in room |

### wellness-service (Sprint 6)
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/wellness/checkin` | ✅ | Submit daily mood check-in |
| GET | `/api/wellness/history` | ✅ | Get mood history |
| GET | `/api/wellness/crisis-lines` | — | Get crisis lines by country |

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
| content | text (encrypted) |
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

Smoke test:
```bash
curl localhost:3000/health
curl localhost:3000/healthz/auth
curl localhost:3000/healthz/user
curl localhost:3000/healthz/booking
```

## Sprints

- **Sprint 0** ✅ — scaffolding, Caddy gateway, Docker Compose
- **Sprint 1** ✅ — auth (signup, login, JWT)
- **Sprint 2** ✅ — user profiles
- **Sprint 3** ✅ — booking service (Phase 2 feature, built early)
- **Sprint 4** 🔲 — matching-service (peer mentor matching algorithm)
- **Sprint 5** 🔲 — messaging-service (anonymous real-time chat, Socket.io)
- **Sprint 6** 🔲 — wellness-service (mood check-in, crisis button data)
- **Sprint 7** 🔲 — community-service (country-specific forums)
- **Sprint 8** 🔲 — moderation-service (AI safety for community)
- **Sprint 9** 🔲 — notifications + RabbitMQ
- **Sprint 10** 🔲 — DevOps, CI/CD, health checks, structured logs
- **Sprint 11** 🔲 — Redis, rate limiting, load testing, deployment
- **Sprint 12** 🔲 — Kafka, event streaming, interview readiness
