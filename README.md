# Safe Mind

Peer support and wellness for international students.

Safe Mind matches a new international student with a **peer mentor from their home country** who has already made the move, then gives them an anonymous chat, a 30-second daily mood check-in and a one-tap crisis button that shows the crisis line where they are now and back home.

It is built as nine TypeScript microservices behind a Caddy gateway, with PostgreSQL, Redis, RabbitMQ and Kafka, and a React frontend.

![Landing page](media/screenshots/landing.webp)

| Dashboard | Mentor matching |
|---|---|
| ![Dashboard](media/screenshots/dashboard.webp) | ![Mentors](media/screenshots/mentors.webp) |
| **Mood insights** | **Sign in** |
| ![Wellness](media/screenshots/wellness.webp) | ![Sign in](media/screenshots/login.webp) |

<p>
  <img src="media/screenshots/mobile-dashboard.webp" alt="Mobile dashboard" width="260">
  &nbsp;
  <img src="media/screenshots/mobile-crisis.webp" alt="Mobile crisis sheet" width="260">
</p>

## Why it exists

International students are more likely to struggle quietly and less likely to walk into campus counselling. What they often want first is someone who sounds like home and has already been through the first winter, the visa paperwork and the lonely weekends. Safe Mind is built around that person, with professional help one step away when peer support is not enough.

## Features

| Priority | Feature | How it works | Code |
|---|---|---|---|
| P0 | **Cultural peer matching** | Rule-based score: home country 40%, university 20%, program 20%, arrival year 20%. Students browse ranked mentors, request one, and the mentor accepts or declines. Either side can end a match. | `matching-service`, `/mentors`, `/matches` |
| P0 | **Anonymous chat** | Socket.io rooms per match. Display names only. Messages encrypted at rest with AES-256-GCM. Sends are validated and throttled. | `messaging-service`, `/chat` |
| P0 | **Daily mood check-in** | One check-in per day (enforced by a unique index). Streaks, a 5-week mood calendar, a trend line and a breakdown. | `wellness-service`, `/dashboard`, `/wellness` |
| P0 | **One-tap crisis button** | Estimates the current country from the device time zone (no location permission, nothing sent) and shows that line next to the home-country line. Works without an account. | `wellness-service`, `features/crisis` |
| 2 | **Counselor booking** | Browse licensed counselors and book sessions; counselors confirm or reject. | `booking-service`, `/counselors`, `/bookings` |
| 2 | **Admin dashboard** | Anonymized daily mood averages and platform activity from the Kafka stream. Admin only. | `wellness-service`, `notification-service`, `/admin` |
| 3 | **Country communities** | Posts and comments scoped to a home country, cached in Redis. | `community-service`, `/community` |
| 3 | **Moderation** | Rule filter first, then an optional LLM classifier; flagged content goes to an admin review queue. | `moderation-service`, `/admin/moderation` |
| | **Notifications** | Match and message events over RabbitMQ into an inbox with an unread badge. Message notifications never contain message text. | `notification-service`, `/notifications` |

## Architecture

```mermaid
flowchart LR
  web[React app<br/>Vite · TanStack Query · Zustand] -->|HTTPS + WebSocket| caddy[Caddy gateway :3000]

  caddy --> auth[auth :3001]
  caddy --> user[user :3002]
  caddy --> booking[booking :3003]
  caddy --> matching[matching :3004]
  caddy --> messaging[messaging :3005<br/>Socket.io]
  caddy --> wellness[wellness :3006]
  caddy --> community[community :3007]
  caddy --> notification[notification :3009]
  community -->|internal only| moderation[moderation :3008]

  auth & user & booking & matching & messaging & wellness & community & moderation & notification --> pg[(PostgreSQL 16)]
  auth & user & booking & matching & messaging & wellness & community & moderation & notification -.-> redis[(Redis<br/>rate limits · cache)]
  matching & messaging -->|match.accepted<br/>message.sent| rabbit[[RabbitMQ]]
  rabbit --> notification
  wellness & community -->|safemind.checkins<br/>safemind.posts| kafka[[Kafka]]
  kafka --> notification
```

The short version:

- **Gateway.** Caddy strips `/api/<service>` and forwards to the right service, adds security headers and a request id, caps request bodies, and refuses the internal moderation endpoint from outside.
- **Services.** Each service owns its tables and runs its own Drizzle migrations at boot. All nine share one HTTP layer (`@safe-mind/http`), so validation, errors, logging, health checks and shutdown behave the same everywhere.
- **Auth.** Stateless JWT (15 minutes) checked in every service by `@safe-mind/verify-token`, with `requireRole` for admin routes. Passwords use bcrypt with cost 12.
- **Events.** RabbitMQ carries user-facing notifications (needs delivery to one consumer). Kafka carries analytics (append-only stream, replayable).
- **Resilience.** Redis rate limiting and caches fail open. Event consumers start in the background with retries, so a slow broker never stops the API from serving.

The full write-up, including data flows and trade-offs, is in [ARCHITECTURE.md](ARCHITECTURE.md).

## Tech stack

| Layer | Choice |
|---|---|
| Language | TypeScript on Node 20 |
| API | Express, Zod, Socket.io |
| Data | PostgreSQL 16 with Drizzle ORM |
| Messaging | RabbitMQ (topic exchange `safemind.events`), Kafka |
| Cache and limits | Redis |
| Gateway | Caddy 2 |
| Frontend | React 19, Vite, TypeScript, Tailwind CSS 4, TanStack Query, Zustand, React Router |
| Tests | `node:test` through `tsx` |
| Delivery | Docker multi-stage images, Docker Compose, GitHub Actions, Dependabot |

## Project layout

```
safe-mind/
├── caddy/Caddyfile            gateway routes, headers, health endpoints
├── docker/service.Dockerfile  one multi-stage image for every service (dev, typecheck, prod)
├── docker-compose.yml         full local stack
├── db/init.sql                shared Postgres enums created on first boot
├── shared/
│   ├── http/                  createApp, startServer, validate, asyncHandler, errors
│   ├── verifyToken/           JWT middleware, requireRole, currentUser
│   ├── logger/                JSON logs in production, readable logs in dev
│   ├── db/                    pool, migrations, withRetry
│   ├── rateLimiter/           Redis rate limiter
│   ├── events/                RabbitMQ publish and consume
│   ├── kafka/                 Kafka producer and consumers
│   └── cors/                  CORS from CORS_ORIGINS
├── <name>-service/src/
│   ├── routes/                paths + validate(...) schemas
│   ├── controllers/           thin asyncHandler functions
│   ├── services/              business logic, no HTTP
│   ├── validators/            Zod schemas and inferred types
│   └── db/                    Drizzle schema and pool
└── frontend/src/
    ├── app/                   App, router with lazy-loaded pages
    ├── layout/                AppShell, sidebar and mobile navigation
    ├── shared/                ui (Avatar, icons, States), lib (axios, token, config)
    └── features/<feature>/    api, hooks, components, pages, index.ts (public API)
```

## Run it locally

You need Docker (Docker Desktop or OrbStack) and Node 20.

```bash
cp .env.example .env
```

```bash
npm install
```

```bash
docker compose up --build
```

```bash
npm run dev -w frontend
```

The API is on http://localhost:3000 and the app on http://localhost:5173.

Optional demo data (100 users: students, mentors, counselors and admins, all with the password `Test1234!`):

```bash
npm run seed
```

Check that everything is up:

```bash
curl localhost:3000/health
```

```bash
for s in auth user booking matching messaging wellness community moderation notification; do curl -s localhost:3000/healthz/$s; echo; done
```

Every service exposes `/health` (process is alive) and `/ready` (database reachable). The `/healthz/<service>` gateway routes call `/ready`.

### Environment variables

| Variable | Used by | Notes |
|---|---|---|
| `JWT_SECRET` | all services | At least 32 random characters in production |
| `MESSAGE_ENCRYPTION_KEY` | messaging | At least 32 characters. Changing it makes old messages unreadable |
| `POSTGRES_*` | Postgres, services | Database name, user and password |
| `REDIS_URL` | rate limiter, caches | Redis being down disables limits and caching, not the app |
| `CORS_ORIGINS` | all services, Socket.io | Comma-separated frontend origins |
| `ANTHROPIC_API_KEY` | moderation | Optional. Without it moderation uses the rule-based classifier only |
| `LOG_FORMAT` | all services | `json` forces JSON logs; production uses JSON by default |
| `VITE_API_URL` | frontend | Gateway URL, defaults to `http://localhost:3000` |

## Tests and checks

```bash
npm test
```

```bash
npm run build --workspaces --if-present
```

```bash
npm run lint -w frontend
```

53 unit tests cover the parts with real rules: match scoring, message encryption and validation, the shared HTTP layer (validation, error mapping, request ids, body limits), the logger, JWT verification, crisis line lookup, community rule filtering, mood streaks and statistics, and time-zone-to-country detection.

## CI/CD

`.github/workflows/ci.yml` runs on every pull request and on pushes to `master`:

1. **Backend**: typecheck every service and run the backend unit tests.
2. **Frontend**: lint, unit tests and a production build (uploaded as an artifact).
3. **Infra**: validate `docker-compose.yml` and the Caddyfile with the real Caddy binary.
4. **Images**: build the production image for all nine services and the frontend, with GitHub Actions layer caching. Pull requests only build; pushes to `master` also publish to Docker Hub when `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` are set.
5. **Smoke test**: start the whole stack with Docker Compose, hit every service through the gateway, then sign up, create a profile and submit a check-in end to end.

Dependabot keeps npm packages and GitHub Actions current.

## API reference

All routes go through the gateway at `/api/<service>`. ✅ means a bearer token is required.

<details>
<summary>auth, users, matching</summary>

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | | Create account, returns `{ user, token }` |
| POST | `/api/auth/login` | | Log in, returns `{ user, token }` |
| GET | `/api/auth/me` | ✅ | Current user |
| POST | `/api/users/profile` | ✅ | Create profile |
| GET | `/api/users/profile` | ✅ | Own profile |
| PATCH | `/api/users/profile` | ✅ | Update own profile |
| DELETE | `/api/users/profile` | ✅ | Delete own profile |
| GET | `/api/users/profile/:id` | | Public profile (real name hidden unless counselor) |
| GET | `/api/users/counselors` | | Counselor directory |
| GET | `/api/matching/mentors` | ✅ | Mentors ranked by match score |
| POST | `/api/matching/select/:mentorId` | ✅ | Request a mentor |
| GET | `/api/matching/my-match` | ✅ | Current matches |
| GET | `/api/matching/incoming` | ✅ | Mentor's pending requests |
| PATCH | `/api/matching/:matchId/respond` | ✅ | Mentor accepts or declines |
| POST | `/api/matching/:matchId/end` | ✅ | Cancel or end a match |
| POST | `/api/matching/skip` | ✅ | Skip and rematch |
| POST | `/api/matching/accept` | ✅ | Accept suggested match |

</details>

<details>
<summary>messaging, wellness, notifications</summary>

| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/messages/rooms` | ✅ | Your chat rooms |
| GET | `/api/messages/rooms/:roomId` | ✅ | Latest 50 messages |
| Socket | `join`, `message:send` → `message:received` | ✅ | Real-time chat (token in handshake) |
| POST | `/api/wellness/checkin` | ✅ | Daily check-in (409 if already done today) |
| GET | `/api/wellness/history?limit=` | ✅ | Mood history (default 30, max 90) |
| GET | `/api/wellness/crisis-lines?country=` | | Crisis line for a country |
| GET | `/api/wellness/admin/trends` | admin | Anonymized daily averages |
| GET | `/api/notifications/` | ✅ | Inbox |
| GET | `/api/notifications/unread` | ✅ | Unread count |
| PATCH | `/api/notifications/read-all` | ✅ | Mark all read |
| PATCH | `/api/notifications/:id/read` | ✅ | Mark one read |
| GET | `/api/notifications/analytics/summary` | admin | Activity from Kafka |

</details>

<details>
<summary>bookings, community, moderation</summary>

| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/bookings` | ✅ | Your bookings |
| POST | `/api/bookings/:counselorId` | ✅ | Book a session (must be in the future) |
| PATCH | `/api/bookings/:bookingId` | ✅ | Confirm, reject or cancel |
| DELETE | `/api/bookings/:bookingId` | ✅ | Cancel |
| GET | `/api/community/posts?country=` | ✅ | Country feed |
| POST | `/api/community/posts` | ✅ | New post (moderated) |
| GET | `/api/community/posts/:postId/comments` | ✅ | Comments |
| POST | `/api/community/posts/:postId/comment` | ✅ | New comment (moderated) |
| GET | `/api/moderation/flags` | admin | Review queue |
| PATCH | `/api/moderation/flags/:flagId` | admin | Resolve a flag |

Errors always look like `{ "error": "message" }`, with `details` for validation failures and a `requestId` on 500s.

</details>

## Status and roadmap

**Done:** every P0 feature, all Phase 2 and Phase 3 features listed above, the shared backend layer, CI/CD with image builds and a full-stack smoke test, and a mobile-first frontend.

**Still to do before a real launch:**

- Deploy to a cloud host (for example Fly.io, Railway or a small Kubernetes cluster) with managed Postgres, Redis and a hosted broker, and real TLS on the gateway.
- Load test the chat and matching paths (k6 is a good fit) and set rate limits from the results.
- Move JWTs out of `localStorage` into an httpOnly cookie with refresh tokens, and add email verification and password reset.
- Integration tests against a real Postgres in CI (Testcontainers), on top of the current unit and smoke tests.
- Observability: ship the JSON logs and request ids to a log store, add metrics and traces with OpenTelemetry.

**Features worth adding next:**

- **Mood-aware nudges:** if check-ins drop for several days, gently suggest messaging your mentor or show the crisis line.
- **Mentor availability and office hours**, plus typing indicators, read receipts and message reporting in chat.
- **Group circles:** small scheduled group chats per country and university, led by a mentor.
- **University partnerships:** an admin portal per university with anonymized trends only, never individual data.
- **Translation and multilingual UI**, starting with the most common home-country languages.
- **Resource library:** short, country-specific guides on banks, phone plans, housing and visas, written by mentors.
- **Push notifications** and a PWA install so check-ins work like a native app.
- **Smarter matching:** learn from accepted and ended matches on top of the current weights, still explainable.

## Docs

- [ARCHITECTURE.md](ARCHITECTURE.md): design, data flows and trade-offs.

## Disclaimer

Safe Mind offers peer support. It is not a crisis service and does not replace professional care. If you or someone else is in danger, call your local emergency number.
