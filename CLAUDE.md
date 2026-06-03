# Safe Mind — Project Memory

Culturally-aware mental health support platform for international students. TypeScript microservices monorepo.

## Workflow

- When Demi says **"next task"** → write code immediately
- When Demi says **"next epic"** → discuss and design before writing code
- No comments in code — ever
- No "Co-Authored-By: Claude" in commits
- Always explain code after writing it

## Stack

- **Language:** TypeScript (Node 20)
- **Framework:** Express
- **Database:** PostgreSQL 16 via Drizzle ORM
- **Gateway:** Caddy reverse proxy
- **Auth:** JWT (15min expiry), bcrypt (cost 12)
- **Orchestration:** Docker Compose (OrbStack on Mac)
- **Package manager:** npm workspaces monorepo
- **Repo:** https://github.com/demilade111/safe-mind

## Monorepo Structure

```
safe-mind/
├── caddy/              ← API gateway config
│   └── Caddyfile
├── db/
│   └── init.sql        ← pre-creates shared enums + drizzle schema on first boot
├── shared/
│   ├── verifyToken/    ← @safe-mind/verify-token (JWT middleware, used by all services)
│   └── db/             ← @safe-mind/db (withRetry helper for DB connections)
├── auth-service/       ← port 3001
├── user-service/       ← port 3002
├── booking-service/    ← port 3003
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
| `/api/auth/*` | auth-service:3001 (prefix stripped) |
| `/api/users/*` | user-service:3002 (prefix stripped) |
| `/api/bookings/*` | booking-service:3003 (prefix stripped) |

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
| GET | `/api/users/counselors` | — | List all counselor profiles |

### booking-service
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/bookings/:counselorId` | ✅ | Book session with counselor |
| GET | `/api/bookings` | ✅ | Get own bookings (student or counselor) |
| PATCH | `/api/bookings/:bookingId` | ✅ | Update booking status |
| DELETE | `/api/bookings/:bookingId` | ✅ | Cancel booking |

## Database Schema

### auth-service — `users`
| Column | Type |
|---|---|
| id | uuid PK |
| email | varchar(255) unique |
| password_hash | varchar(255) |
| role | enum(student, counselor) |
| created_at | timestamptz |
| updated_at | timestamptz |

### user-service — `profiles`
| Column | Type |
|---|---|
| id | uuid PK |
| user_id | uuid unique |
| role | enum(student, counselor) |
| full_name | varchar(255) |
| nationality | varchar(100) |
| languages | text[] |
| bio | text nullable |
| university | varchar nullable (student) |
| specialties | text[] nullable (counselor) |
| years_of_experience | integer nullable (counselor) |
| created_at | timestamptz |
| updated_at | timestamptz |

### booking-service — `bookings`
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

## Key Decisions

- **Caddy** over Express gateway — config not code, gateway owns no domain logic
- **Drizzle** over Prisma — thin ORM, real SQL, full TypeScript types
- **JWT** over sessions — stateless, works across all microservices without shared state
- **Role on profile** — role saved from JWT at profile creation, avoids cross-service calls for counselor listing
- **Counselor validation in booking** — raw SQL query against profiles table (shared Postgres)
- **db/init.sql** — pre-creates shared Postgres enums and drizzle schema to prevent migration race condition on first boot
- **auth-service healthcheck** — user-service and booking-service wait for auth-service to be healthy before starting, ensures sequential migrations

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
- **Sprint 2** ✅ — user profiles, counselor discovery
- **Sprint 3** ✅ — booking (create, confirm, cancel)
- **Sprint 4** 🔲 — messaging-service (student ↔ counselor chat)
