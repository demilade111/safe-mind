# Safe Mind

Peer support and wellness for international students. Safe Mind matches a new international student with a peer mentor from their home country who has already been through the move, then gives them a private chat, a daily mood check-in and a one-tap crisis button.

## Features

| | Feature | Where |
|---|---|---|
| P0 | **Cultural peer matching**: rule-based scoring on home country (40%), university (20%), program (20%) and arrival year (20%) | `matching-service`, `/mentors`, `/matches` |
| P0 | **Anonymous chat**: real-time Socket.io rooms, display names only, messages encrypted at rest with AES-256-GCM | `messaging-service`, `/chat` |
| P0 | **Daily mood check-in**: 30-second emoji check-in with streaks, mood calendar, trend and breakdown | `wellness-service`, `/dashboard`, `/wellness` |
| P0 | **One-tap crisis button**: local crisis line looked up from the student's home country | `wellness-service`, available on every screen |
| 2 | **Counselor booking**: browse and book multicultural counselors | `booking-service`, `/counselors`, `/bookings` |
| 2 | **University admin dashboard**: anonymized wellness trends and platform activity | `wellness-service`, `notification-service`, `/admin` |
| 3 | **Country communities**: forums scoped to your home country | `community-service`, `/community` |
| 3 | **AI moderation**: rule filter plus Claude-assisted classification, with an admin review queue | `moderation-service`, `/admin/moderation` |
| | **Notifications**: match and message alerts delivered over RabbitMQ, with an inbox and unread badge | `notification-service`, `/notifications` |

## Architecture

```
React (Vite) ──► Caddy gateway :3000 ──► auth · user · booking · matching · messaging · wellness · community · moderation · notification
                                             │                        │            │            │
                                         PostgreSQL 16 (Drizzle)   RabbitMQ (match.accepted, message.sent)   Kafka (check-in analytics)   Redis (rate limits, match cache)
```

- **Gateway:** Caddy routes `/api/<service>/*` to each service and proxies `/socket.io` to messaging.
- **Auth:** stateless JWT (15 min) verified by the shared `@safe-mind/verify-token` package, with `requireRole` for RBAC.
- **Data:** each service owns its tables and runs its own Drizzle migrations on boot (`withRetry` from `@safe-mind/db`).
- **Events:** RabbitMQ topic exchange `safemind.events` for notifications; Kafka topic `safemind.checkins` for analytics.
- **Rate limiting:** Redis-backed, shared across services, fails open if Redis is down.

## Stack

TypeScript · Node 20 · Express · Socket.io · PostgreSQL 16 · Drizzle ORM · Zod · Redis · RabbitMQ · Kafka · Caddy · Docker Compose · React 19 · Vite · TanStack Query · Zustand · Tailwind CSS 4 · GitHub Actions

## Run locally

```bash
cp .env.example .env
cp frontend/.env.example frontend/.env
npm install
npm run dev
```

`npm run dev` runs `docker compose up --build` and boots Postgres, Redis, RabbitMQ, Kafka, Caddy and all nine services. Start the frontend in a second terminal:

```bash
npm run dev -w frontend
```

Open http://localhost:5173. Seed demo mentors and students with `npm run seed`.

Set `MESSAGE_ENCRYPTION_KEY` (32+ characters) before running in any shared environment. Set `ANTHROPIC_API_KEY` to turn on AI moderation; without it moderation uses the heuristic classifier.

## Tests

```bash
npm test
```

Unit tests use Node's built-in test runner through `tsx` and cover match scoring, message encryption, chat payload validation, the community rule filter, crisis-line lookup, check-in validation and JWT/RBAC middleware. CI runs typecheck, build, tests and frontend lint on every push and pull request, then builds and pushes all nine service images to Docker Hub from `master`.

## Smoke test

```bash
curl localhost:3000/health
curl localhost:3000/healthz/auth
curl localhost:3000/healthz/matching
curl localhost:3000/healthz/messaging
```

## Services

| Service | Port | Responsibility |
|---|---|---|
| `caddy` | 3000 | Gateway |
| `auth-service` | 3001 | Signup, login, JWT |
| `user-service` | 3002 | Profiles, mentor and counselor discovery |
| `booking-service` | 3003 | Counselor bookings |
| `matching-service` | 3004 | Peer matching, requests, ending matches |
| `messaging-service` | 3005 | Chat rooms, encrypted messages, Socket.io |
| `wellness-service` | 3006 | Check-ins, history, crisis lines, admin trends |
| `community-service` | 3007 | Country forums |
| `moderation-service` | 3008 | Content classification and review queue |
| `notification-service` | 3009 | Notification inbox, analytics consumer |
