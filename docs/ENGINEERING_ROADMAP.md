# Safe Mind Engineering Roadmap

## Engineering Point of View
This roadmap answers the question: "What do we build first so later complexity is earned, not forced?"

## Phase Order

### Phase 1: Product Skeleton
Build:
- frontend app shell
- backend app shell
- auth
- base schema
- role-based access

Reason:
Without this, every later feature is built on sand.

### Phase 2: Core Domain
Build:
- student profiles
- counselor profiles
- matching
- booking

Reason:
This proves the actual product before social and AI layers are added.

### Phase 3: Community Domain
Build:
- posts
- comments
- replies
- moderation-ready status model

Reason:
This creates the domain where AI moderation matters.

### Phase 4: Safety Layer
Build:
- rule-based moderation
- AI moderation
- admin review queue
- moderation audit records

Reason:
This makes AI operational and trustworthy, not cosmetic.

### Phase 5: Async Layer
Build:
- RabbitMQ
- background workers
- notifications
- retries

Reason:
This is the right moment to introduce asynchronous processing because there is now real work to offload.

### Phase 6: DevOps Layer
Build:
- Dockerfiles
- Docker Compose
- CI pipeline
- health endpoints
- logs
- observability basics

Reason:
Now the app exists enough to be deployed and measured meaningfully.

### Phase 7: Performance and Reliability
Build:
- load tests
- bottleneck fixes
- Redis
- rate limiting
- idempotency improvements

Reason:
Only now do performance and resilience claims have evidence behind them.

### Phase 8: Platform Evolution
Build:
- API Gateway
- event publishing
- Kafka
- module extraction into services

Reason:
This is where the platform becomes architecturally advanced. We do it late because now we know where the real seams are.

## When to Add Specific Technologies

### Add RabbitMQ When
- requests are doing too much synchronous work
- moderation and notifications should run in background
- you want to learn retries and job processing

### Add Redis When
- you need caching
- you need rate limiting support
- you need faster reads for hot paths

### Add API Gateway When
- you have multiple backends or separation-ready modules
- cross-cutting concerns are repeating
- centralized auth, rate limiting, or routing matters

### Add Kafka When
- more than one downstream consumer needs the same event
- analytics and event history become important
- you want event-driven expansion

## Architecture Principle
Do not build for imaginary scale.
Build for current clarity, then evolve toward real complexity in a way you can explain.

## Deliverable Mindset
Every phase should leave behind:
- working product value
- new technical depth
- one or more interview talking points
- documentation of why the design changed
