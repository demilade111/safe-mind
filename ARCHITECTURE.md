# Safe Mind architecture

This document explains how Safe Mind is put together and why. For setup and features, see the [README](README.md).

## 1. Goals that shaped the design

1. **Privacy first.** Students talk about things they would not tell their university. Real names stay out of chat, messages are encrypted at rest, notifications never carry message text, and admin analytics are anonymized.
2. **Help is always reachable.** The crisis line must work even if most of the system is down, and without an account.
3. **Independent features.** Matching, chat, check-ins, community and booking change at different speeds, so they live in separate services that deploy on their own.
4. **Consistent engineering.** Nine services only stay maintainable if they behave the same way, so validation, errors, logging, health checks and shutdown come from one shared package.

## 2. System overview

```mermaid
flowchart TB
  subgraph Client
    web[React SPA]
  end

  subgraph Edge
    caddy[Caddy gateway<br/>routing · headers · request id · body limit]
  end

  subgraph Services
    auth[auth-service]
    user[user-service]
    booking[booking-service]
    matching[matching-service]
    messaging[messaging-service<br/>REST + Socket.io]
    wellness[wellness-service]
    community[community-service]
    moderation[moderation-service]
    notification[notification-service]
  end

  subgraph Data
    pg[(PostgreSQL 16)]
    redis[(Redis)]
    rabbit[[RabbitMQ<br/>safemind.events]]
    kafka[[Kafka]]
  end

  web --> caddy
  caddy --> auth & user & booking & matching & messaging & wellness & community & notification
  community -->|HTTP, internal| moderation
  Services --> pg
  Services -.->|rate limits| redis
  matching -.->|match cache| redis
  community -.->|feed cache| redis
  matching -->|match.accepted| rabbit
  messaging -->|message.sent| rabbit
  rabbit --> notification
  wellness -->|safemind.checkins| kafka
  community -->|safemind.posts| kafka
  kafka --> notification
```

| Service | Port | Owns | Talks to |
|---|---|---|---|
| auth | 3001 | `users` (email, bcrypt hash, role) | Postgres |
| user | 3002 | `profiles` (home country, university, display name, languages, bio) | Postgres |
| booking | 3003 | `bookings` | Postgres |
| matching | 3004 | `matches` | Postgres, Redis cache, RabbitMQ |
| messaging | 3005 | `rooms`, `messages` (encrypted) | Postgres, RabbitMQ |
| wellness | 3006 | `checkins`, crisis line data | Postgres, Kafka |
| community | 3007 | `posts`, `comments` | Postgres, Redis cache, moderation, Kafka |
| moderation | 3008 | `flags` | Postgres, optional LLM API |
| notification | 3009 | `notifications`, activity counters | Postgres, RabbitMQ, Kafka |

All services share one Postgres instance in development but each one only reads and writes its own tables and keeps its own migration history (`__drizzle_migrations_<service>`). Splitting them onto separate databases later is a configuration change, not a code change.

## 3. Request lifecycle

A request such as `POST /api/wellness/checkin` goes through these steps:

1. **Caddy** matches `/api/wellness` and `/api/wellness/*`, strips the prefix, sets `X-Request-Id`, adds security headers and rejects bodies over 1 MB.
2. **`createApp`** in `@safe-mind/http` runs the same middleware stack in every service:
   - security headers and `x-powered-by` removal
   - request context: reuses or creates the request id and logs method, path, status and duration when the response finishes
   - CORS from `CORS_ORIGINS`
   - JSON parsing with a 100 kB limit
   - Redis rate limiting (300 requests per 5 minutes per IP, stricter on login and signup)
3. **The route** declares its checks: `verifyToken`, `requireRole("admin")` where needed, and `validate({ body, query, params })` with Zod. Parsed values replace the raw ones, so controllers receive clean, typed input.
4. **The controller** is a thin `asyncHandler` that reads the user with `currentUser(req)` and calls a service function.
5. **The service** holds the business rules and talks to the database. It throws `AppError(message, status)` for expected failures.
6. **The error handler** turns every failure into the same shape:

| Failure | Response |
|---|---|
| Zod validation | `400 { error: "Validation failed", details }` |
| `AppError` | its status and message |
| Malformed JSON | `400` |
| Body too large | `413` |
| Postgres invalid id (`22P02`) | `400` |
| Postgres unique violation (`23505`) | `409` |
| Anything else | `500 { error: "Internal server error", requestId }`, with the stack logged, not returned |

Each service has `/health` (the process is alive) and `/ready` (the database answers). Docker healthchecks and the gateway's `/healthz/<service>` routes use `/ready`. On `SIGTERM` the server stops accepting connections, finishes in-flight requests, closes the database pool and Redis, then exits, with a 10-second hard limit.

## 4. Key flows

### Peer matching

```mermaid
sequenceDiagram
  participant S as Student
  participant M as matching-service
  participant DB as Postgres
  participant R as RabbitMQ
  participant N as notification-service
  S->>M: GET /mentors
  M->>DB: student profile + available mentors
  M->>M: scoreMatch (country 40, university 20, program 20, arrival year 20)
  M-->>S: mentors ranked by score
  S->>M: POST /select/:mentorId
  M->>DB: insert match (pending), 409 if one is already open with this mentor
  Note over M: mentor sees it in GET /incoming
  M->>DB: mentor accepts → status accepted
  M->>R: publish match.accepted
  R->>N: deliver
  N->>DB: create notification for the student
```

The scoring function is a pure module (`matching-service/src/services/score.ts`) with unit tests. Arrival year gives full points for the same year and partial points for nearby years (within 2 years, then within 4), so someone who arrived a year or two earlier still ranks well. Matching is case-insensitive so "nigeria" and "Nigeria" still match.

Rule-based scoring was chosen over machine learning on purpose: it is explainable to students ("you share a home country and university"), it works with zero historical data, and the weights come straight from the product requirements.

### Anonymous chat

- The client connects to Socket.io through the gateway with the JWT in the handshake. The server verifies it before accepting the connection.
- `join` and `message:send` payloads are validated with Zod (room id must be a UUID, content 1 to 2000 characters after trimming). The server checks room membership on every join and every send.
- Each socket may send 20 messages per 10 seconds.
- Messages are encrypted with AES-256-GCM before they are stored. The key is the SHA-256 of `MESSAGE_ENCRYPTION_KEY`, each message gets a random 12-byte IV, and the stored value is `enc:v1:<iv>:<tag>:<ciphertext>`. The version prefix leaves room for key rotation, and old plaintext rows are still readable.
- History returns the latest 50 messages, oldest first.
- After saving, the service publishes `message.sent` with only the recipient and room id. The notification says "You have a new message", never the content.

### Daily check-in and analytics

- A unique index on `(user_id, checkin_date)` enforces one check-in per day even under concurrent requests; a duplicate returns `409`.
- After the insert, wellness publishes `{ moodScore, checkinDate }` to Kafka without waiting for it. There is no user id in the event, so the analytics stream is anonymous by construction.
- notification-service consumes the topic and records each event for the admin activity summary; wellness-service serves the anonymized daily averages.
- The frontend works out streaks, averages, the calendar and the trend from the history, in pure functions with unit tests.

### Crisis button

- `GET /api/wellness/crisis-lines?country=` is public and served from an in-memory table, so it keeps working if the database is down.
- The frontend estimates the current country from `Intl.DateTimeFormat().resolvedOptions().timeZone`. That needs no permission prompt and sends nothing anywhere. It shows the line for where the student is now and, when different, the line for their home country.
- The button is in the app sidebar, the mobile top bar and the landing page navbar, so it is one tap from anywhere, signed in or not.

### Community moderation

1. A post or comment is checked by a fast local rule filter in community-service (blocked words and spam patterns such as "make money" or "$200/day").
2. It then calls moderation-service `/check` over the internal network. That endpoint is blocked at the gateway, so only services can reach it.
3. moderation-service scores the text with an LLM classifier when an API key is configured and falls back to a heuristic classifier otherwise. Harassment or spam scoring 0.85 or more is hidden automatically, any other concern scoring 0.4 or more goes to the admin review queue, and likely self-harm (0.5 or more) is treated as a crisis signal rather than a rule break.

## 5. Why two message brokers

| | RabbitMQ | Kafka |
|---|---|---|
| Used for | Notifications (`match.accepted`, `message.sent`) | Analytics (`safemind.checkins`, `safemind.posts`) |
| Shape | Work queue: each event handled once by one consumer | Log: events kept, can be replayed by new consumers |
| Why | We want each notification created once, with acknowledgements and redelivery | We want to add new analytics later and backfill them from history |

Using both is more than a project this size strictly needs. It was a deliberate choice to show the difference between task messaging and event streaming, and the code keeps them behind small shared packages (`@safe-mind/events`, `@safe-mind/kafka`) so either could be swapped.

## 6. Failure handling

| If this fails | What happens |
|---|---|
| Redis | Rate limiting and caches turn off; requests still succeed |
| RabbitMQ or Kafka at startup | notification-service serves its API and retries consumers in the background |
| Kafka while checking in | The check-in is saved; the analytics event is logged as failed |
| Moderation LLM | Falls back to the heuristic classifier |
| Postgres at boot | `withRetry` retries migrations before the service gives up |
| One service | Only that feature is affected; the gateway keeps routing the rest |

## 7. Security

- Passwords: bcrypt cost 12, 8 to 72 characters (bcrypt ignores bytes beyond 72). Login always runs a bcrypt comparison, even for unknown emails, so response time does not reveal whether an account exists. Emails are compared case-insensitively.
- Tokens: HS256 JWT, 15-minute expiry, verified locally in every service with no shared session store. On a 401 the frontend clears the session and returns to sign-in.
- Authorization: `requireRole` for admin routes; ownership checks in services (only members can read a room, only the student can cancel a booking).
- Input: every body, query and path parameter is validated with Zod; ids must be UUIDs.
- Privacy: public profiles hide real names except for counselors; notifications and analytics events carry no personal content.
- Headers: `nosniff`, `X-Frame-Options: DENY` and a strict referrer policy at both the gateway and the services.
- Known gaps: the JWT lives in `localStorage`, there is no refresh token or email verification yet, and the encryption key is a single static secret. These are listed in the roadmap.

## 8. Frontend

- **Feature folders.** Each folder in `src/features` holds its own `api`, `hooks`, `components` and `pages`, and exposes a small public API through `index.ts`. Other features import only from that index, which keeps dependencies visible and stops cross-feature tangles.
- **Layers.** `app` (router and providers) → `layout` (app shell and navigation) → `features` → `shared` (UI primitives and libraries). Imports only point downwards.
- **State.** Server data lives in TanStack Query (caching, refetching, invalidation after mutations). Client state lives in small Zustand stores: session, sidebar, crisis sheet.
- **Session bootstrap.** The auth store starts as `checking` when a token exists. Route guards show a loader until `/auth/me` and the profile load, then send the user to the right place (sign-in, profile setup or the page they asked for). This avoids flashes of the wrong page.
- **Performance.** Every page is lazy loaded, so the landing page does not download chat or admin code.
- **Mobile.** A sidebar on desktop and a top bar, bottom tab bar and "More" sheet on mobile. The crisis sheet becomes a bottom sheet on small screens.

## 9. Delivery

- **One Dockerfile** (`docker/service.Dockerfile`) builds every service with stages:
  - `dev`: hot reload with ts-node-dev; Compose mounts the source.
  - `typecheck`: runs `tsc`, so a type error fails the image build.
  - `prod`: production dependencies only, runs as the unprivileged `node` user.
- **Compose** brings up Postgres, Redis, RabbitMQ, Kafka, Caddy and all nine services, with healthchecks on `/ready` so dependents wait for real readiness.
- **The frontend image** builds with Vite and serves static files from nginx, with long cache headers for hashed assets and an SPA fallback.
- **CI** checks backend and frontend separately, validates the Compose file and Caddyfile, builds all ten images on every pull request, publishes them from `master`, and runs a full-stack smoke test that signs up, creates a profile and checks in through the gateway.

## 10. Trade-offs and what I would change at scale

- **Shared Postgres instance.** Simple for development; at scale each service would get its own database, or at least its own schema and credentials.
- **Cross-service reads.** matching-service reads mentor profiles from the profiles table. At scale it would keep its own copy, updated by `profile.updated` events, so user-service can change its schema freely.
- **Outbox pattern.** Events are published after the database commit, so a crash between the two can drop an event. A transactional outbox table would make delivery reliable.
- **Socket.io scaling.** One messaging instance is fine now. Several instances would need the Socket.io Redis adapter so rooms span servers.
- **Search and recommendations.** Mentor ranking is computed per request and cached. With thousands of mentors it would move to a precomputed table refreshed on profile changes.
