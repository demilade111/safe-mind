# Safe Mind Decision Framework

## Why This Document Exists
This project should not feel like random tech was added for résumé points.

For every major technical addition, we should be able to answer:
- what problem appeared
- why the current design was no longer enough
- what options we considered
- why we chose this solution
- what tradeoff we accepted

That is how you build a project you can explain well in interviews.

## Core Build Principle
We do not start with the most complex architecture.
We start with the simplest architecture that solves the current problem well.
Then we evolve the system only when a new constraint appears.

## Decision Rule
Before adding a new technology, ask:

1. What pain exists right now?
2. Can the current system handle it simply?
3. What breaks if we do nothing?
4. What are 2 or 3 possible solutions?
5. Which option gives the best learning value without unnecessary complexity?

## Architecture Evolution Path

### Stage 1: Modular Monolith
Use when:
- the product is still being shaped
- the core domain is not stable yet
- speed and clarity matter most

Why:
- fastest to build
- easiest to debug
- easiest to reason about as a solo builder
- still allows clean module boundaries

Tradeoff:
- less independent scaling
- less realistic distributed-system behavior at the start

Interview explanation:
"I started with a modular monolith because the domain was still evolving. I wanted fast iteration, simpler debugging, and clear business boundaries before introducing network complexity."

### Stage 2: Background Jobs with RabbitMQ
Add when:
- requests are waiting on slow work
- moderation or notifications should not block the API response
- retries and failure handling matter

Why:
- good fit for task-based async work
- teaches producers, consumers, retries, and dead-letter queues

Tradeoff:
- eventual consistency
- more operational complexity
- more moving parts to monitor

Interview explanation:
"I introduced RabbitMQ once moderation and notifications became too slow or operationally important to keep in the request path."

### Stage 3: Redis
Add when:
- repeated reads are becoming expensive
- session/cache/rate limit storage is useful
- hot endpoints need faster response times

Why:
- great for cache lookups
- useful for rate limiting counters
- good fit for short-lived fast-access data

Tradeoff:
- cache invalidation complexity
- more infrastructure to run
- potential stale reads if misused

Interview explanation:
"I added Redis after identifying hot paths and cross-cutting concerns like caching and rate limiting. I did not add it on day one because Postgres was sufficient initially."

### Stage 4: API Gateway
Add when:
- more than one backend service or extraction-ready module exists
- auth checks, routing, and rate limiting are being repeated
- cross-cutting concerns need centralization

Why:
- central request routing
- centralized auth enforcement
- better place for rate limiting and request policies

Tradeoff:
- one more layer in the request path
- can become a bottleneck if badly configured
- adds configuration and observability overhead

Interview explanation:
"I added an API Gateway after the backend started separating into clearer service boundaries. Before that, a gateway would have added complexity without enough value."

### Stage 5: Kafka
Add when:
- multiple consumers need to react to the same event
- analytics and event history matter
- the system benefits from event-driven expansion

Why:
- good for durable event streams
- strong fit for analytics, audit-style events, and multiple downstream consumers

Tradeoff:
- steeper learning curve
- more complex local and production operations
- overkill if only one consumer needs the message

Interview explanation:
"I added Kafka only after there were real platform events with multiple interested consumers. RabbitMQ handled jobs well, but Kafka was a better fit for event streaming."

## Technology Tradeoffs

### Why PostgreSQL
Use because:
- the data is relational
- bookings, users, profiles, and moderation records need consistency
- joins and transactional integrity matter

Good fit for:
- users
- counselors
- bookings
- posts
- comments
- moderation decisions

Tradeoff:
- less natural for some document-heavy or highly flexible schemas
- horizontal scaling is more involved than simpler NoSQL starts

Interview explanation:
"I chose PostgreSQL because the domain is relationship-heavy and transactional consistency matters for bookings, profiles, and moderation records."

### Why Not MongoDB First
Avoid first because:
- the core domain has strong relationships
- booking and moderation logic benefit from clear relational constraints

Use later only if:
- there is a specific document-oriented need
- a new subsystem genuinely benefits from it

### Why RabbitMQ Before Kafka
Reason:
- moderation and notifications are jobs first, not streams first
- one producer to one worker flow is easier to justify early

### Why Redis Later, Not Day One
Reason:
- caching is only useful after we know the hot paths
- premature caching hides bad query design

### Why API Gateway Later, Not Day One
Reason:
- a gateway shines when there are multiple services or strong cross-cutting concerns
- with one backend app, it adds ceremony before value

## Service Creation Rule
We create a new service only when at least one of these becomes true:

- the domain boundary is clear and stable
- the module has different scaling needs
- the module has different operational needs
- the module has different deployment cadence
- the module has become hard to reason about inside the monolith

## Likely Service Extraction Order

### 1. Auth Service
Extract when:
- identity concerns are growing
- multiple apps or services need shared auth

### 2. Moderation Service
Extract when:
- AI and rule-based moderation workflows become operationally complex
- worker scaling differs from core API scaling

### 3. Notification Service
Extract when:
- delivery channels expand
- retries, templates, and provider integrations grow

### 4. Booking Service
Extract when:
- scheduling logic becomes complex
- high booking traffic needs isolated scaling

## Rate Limiting Rule
Add rate limiting when:
- authentication endpoints need abuse protection
- comment/post endpoints are vulnerable to spam
- public APIs need fairness controls

Good first targets:
- login
- signup
- comment creation
- post creation

Interview explanation:
"I added rate limiting where abuse risk was highest first, rather than globally over-engineering every endpoint."

## Observability Rule
Add structured logs early.
Add metrics once flows are stable.
Add tracing once async workflows and multi-service flows exist.

## What To Do Next Rule
At the end of each build milestone, ask:
- what part is now slow?
- what part is now fragile?
- what part is now duplicated?
- what part is now hard to explain?

The answer tells us the next architectural move.
