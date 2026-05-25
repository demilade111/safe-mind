# Safe Mind Sprint Execution Plan

## Purpose
This is the full senior-engineer build plan for Safe Mind.

It is meant to answer:
- what we build each sprint
- why we build it in that order
- what services are involved
- what infrastructure is introduced
- when API Gateway, RabbitMQ, Redis, Kafka, DevOps, deployment, and DNS appear
- what we intentionally delay
- what tradeoffs we are making
- what you should be able to explain after each sprint

This is the most execution-focused planning doc in the project.

## Project Mode
Architecture style:
- microservices from the start
- beginner-friendly boundaries
- controlled complexity
- product-first, engineering-second, scale-third

Initial services:
- `api-gateway`
- `auth-service`
- `user-service`
- `booking-service`
- `community-service`

Later services:
- `moderation-service`
- `notification-service`

Later infrastructure:
- `rabbitmq`
- `redis`
- `kafka`

## Global Engineering Principles

### Principle 1: Product Need Comes First
We do not add architecture because it sounds advanced.
We add architecture because the current product flow creates a real need.

### Principle 2: Learn One Layer at a Time
We separate:
- core product flows
- service boundaries
- async jobs
- performance improvements
- event streaming

This keeps learning clear and prevents chaos.

### Principle 3: Every Sprint Must Be Demoable
At the end of every sprint, there should be something real to show:
- working feature
- real system flow
- real technical explanation

### Principle 4: Delay Complexity Until Earned
From day one we will have:
- microservices
- API Gateway
- PostgreSQL

But we will delay:
- RabbitMQ
- Redis
- rate limiting
- Kafka
- DNS
- production observability stack

until the system actually needs them.

## Sprint Overview

### Sprint 1
Theme:
Foundation, auth, gateway, and local microservice setup

### Sprint 2
Theme:
Profiles and counselor discovery

### Sprint 3
Theme:
Matching and booking workflows

### Sprint 4
Theme:
Community posts and comments

### Sprint 5
Theme:
Moderation service and AI safety flow

### Sprint 6
Theme:
Notification service and RabbitMQ async workflows

### Sprint 7
Theme:
DevOps, Docker hardening, CI/CD, health checks, logs

### Sprint 8
Theme:
Load testing, Redis, rate limiting, deployment, DNS

### Sprint 9
Theme:
Kafka, event streaming, analytics evolution

### Sprint 10
Theme:
Architecture refinement, interview prep, and production-readiness narrative

---

## Sprint 1: Foundation, Auth, and Gateway

### PM Outcome
Users can sign up, log in, and access the right parts of the platform based on role.

### Engineering Outcome
The system has a real microservice entry point and a clean local development foundation.

### Services Involved
- `api-gateway`
- `auth-service`
- `user-service`

### What We Build
- project folder and service structure
- frontend scaffold
- gateway scaffold
- auth-service scaffold
- user-service scaffold
- PostgreSQL setup
- signup flow
- login flow
- JWT issuance
- role-based auth for `student`, `counselor`, `admin`
- protected frontend routes

### Infra Introduced This Sprint
- `API Gateway`
- `PostgreSQL`
- `Docker Compose` for local development

### Why API Gateway Starts Here
Because we are learning microservices from the start, the frontend should have one backend entry point from day one.

The gateway will:
- route requests
- validate tokens later or immediately depending on implementation
- keep frontend integration simple

### Why PostgreSQL Starts Here
Because:
- users and roles are relational
- future profiles and bookings depend on strong relationships
- consistency matters more than schema flexibility

### What We Are Intentionally Not Adding Yet
- RabbitMQ
- Redis
- Kafka
- rate limiting
- DNS
- cloud deployment

### Why We Delay Them
Because no current problem requires them yet.

### Technical Risks
- auth flow confusion across gateway and auth-service
- token validation strategy being unclear
- service-to-service communication setup issues

### Key Technical Decisions
- one Postgres instance, shared physically but table ownership separated logically by service
- HTTP communication between services
- one frontend calling only the gateway

### Testing
- signup happy path
- login happy path
- protected route rejection
- wrong role access rejection

### What You Should Be Able To Explain After Sprint 1
- why we used microservices from day one
- why we still kept the number of services small
- why the API Gateway exists from the start
- why PostgreSQL was chosen
- how auth flows through gateway and auth-service

---

## Sprint 2: Profiles and Counselor Discovery

### PM Outcome
Students and counselors can create profiles, and students can browse counselors.

### Engineering Outcome
The domain starts becoming meaningful, and service ownership is clearer.

### Services Involved
- `api-gateway`
- `auth-service`
- `user-service`

### What We Build
- student profile create/update
- counselor profile create/update
- counselor listing API
- counselor detail API
- student onboarding flow
- counselor onboarding flow

### Infra Introduced This Sprint
- none new

### Why No New Infra Yet
The system still needs feature depth more than platform expansion.

### What We Are Intentionally Not Adding Yet
- Redis
- RabbitMQ
- Kafka
- rate limiting
- booking-service logic beyond scaffold if not needed yet

### Key Technical Decisions
- profile logic lives in `user-service`
- auth data and profile data stay separated
- role checks happen through gateway and/or service guards

### Technical Risks
- over-coupling profile logic with auth logic
- vague counselor data model
- overbuilding recommendation logic too early

### Testing
- create student profile
- create counselor profile
- fetch counselor list
- fetch counselor detail

### What You Should Be Able To Explain After Sprint 2
- why auth and profiles are different services
- why counselor browsing belongs in user-service at this stage
- why no Redis is needed yet

---

## Sprint 3: Matching and Booking

### PM Outcome
Students can find relevant counselors and book sessions.

### Engineering Outcome
The first major domain workflow becomes complete.

### Services Involved
- `api-gateway`
- `user-service`
- `booking-service`

### What We Build
- recommendation logic based on language, timezone, and specialty
- counselor availability slots
- create booking
- cancel booking
- reschedule booking
- booking dashboards for student and counselor

### Infra Introduced This Sprint
- `booking-service` fully activated if only scaffolded earlier

### Why Booking Gets Its Own Service
Because scheduling and booking logic:
- has strong transactional rules
- has different business constraints
- is a clear bounded context

### What We Are Intentionally Not Adding Yet
- RabbitMQ
- Redis
- Kafka
- notification-service
- rate limiting

### Why Not Yet
Booking is still a synchronous product flow.
We should understand it before making it distributed in more complicated ways.

### Technical Risks
- double-booking conflicts
- timezone mistakes
- weak booking status model

### Key Technical Decisions
- booking remains synchronous
- Postgres handles availability and booking consistency
- matching stays in `user-service` for now rather than becoming its own service

### Testing
- recommendation logic
- create booking
- reschedule booking
- booking conflict prevention

### What You Should Be Able To Explain After Sprint 3
- why booking got its own service
- why matching did not get its own service yet
- why we still do not need RabbitMQ

---

## Sprint 4: Community, Posts, and Comments

### PM Outcome
Users can create support posts and participate in discussions.

### Engineering Outcome
We create the content domain that later justifies moderation and async workflows.

### Services Involved
- `api-gateway`
- `community-service`

### What We Build
- post creation
- post listing
- post detail
- comment creation
- reply threading
- comment status field prepared for moderation states

### Infra Introduced This Sprint
- none new

### Why No New Infra Yet
We are still building the domain before building the safety and async layers on top of it.

### What We Are Intentionally Not Adding Yet
- RabbitMQ
- moderation-service
- notification-service
- Redis
- Kafka

### Technical Risks
- unclear reply/thread structure
- comment model not being moderation-ready
- coupling user-facing content logic to future moderation rules

### Key Technical Decisions
- comment records include moderation-friendly status values like `PENDING`, `APPROVED`, `REJECTED`
- community-service owns posts and comments

### Testing
- create post
- create comment
- create reply
- view nested discussion

### What You Should Be Able To Explain After Sprint 4
- why community is its own service
- how content was designed to prepare for moderation later
- why the system still does not need RabbitMQ yet

---

## Sprint 5: Moderation Service and AI Safety

### PM Outcome
Unsafe community content can be reviewed, filtered, and escalated.

### Engineering Outcome
We introduce the first new service based on operational and domain separation.

### Services Involved
- `api-gateway`
- `community-service`
- `moderation-service`

### What We Build
- `moderation-service`
- moderation decision model
- rule-based screening
- AI moderation integration
- comment status updates
- admin review queue
- admin moderation page

### Infra Introduced This Sprint
- `moderation-service`
- AI provider integration

### Why Moderation Becomes Its Own Service Now
Because moderation:
- is a separate domain concern from simple content CRUD
- has different operational complexity
- will likely scale differently
- involves AI, rules, review workflows, and audit logic

### Initial Communication Pattern
Start with synchronous moderation integration if needed for learning clarity.

Flow:
- comment submitted
- comment stored as `PENDING`
- moderation-service evaluates
- community-service updates status

### What We Are Intentionally Not Adding Yet
- RabbitMQ unless moderation latency is already painful
- Kafka
- Redis

### Why
First learn the moderation flow clearly.
Then move it async once the pain is visible.

### Technical Risks
- AI latency
- unclear moderation statuses
- poor auditability
- moderation logic becoming inconsistent

### Key Technical Decisions
- separate moderation concerns from content management
- combine rule-based checks and AI checks
- store moderation decisions for explainability

### Testing
- safe comment path
- unsafe comment path
- admin review path
- moderation audit record creation

### What You Should Be Able To Explain After Sprint 5
- why moderation became its own service
- why AI alone is not enough without rules and audit logs
- why the first version may still be synchronous

---

## Sprint 6: Notification Service and RabbitMQ

### PM Outcome
Users receive updates and reminders without slowing down the product experience.

### Engineering Outcome
We introduce the first real async platform layer.

### Services Involved
- `api-gateway`
- `community-service`
- `moderation-service`
- `booking-service`
- `notification-service`

### What We Build
- `notification-service`
- booking reminder workflows
- moderation result notifications
- `RabbitMQ`
- message producer logic
- message consumer workers
- retry strategy

### Infra Introduced This Sprint
- `RabbitMQ`
- queue consumers
- background job processing

### Why RabbitMQ Comes Here
Because now we have real task-based background work:
- moderate comment jobs
- send notification jobs
- maybe reminder scheduling or notification fan-out

RabbitMQ is the right fit because these are jobs, not broad event-streaming needs.

### What Moves to Async
- comment moderation if synchronous latency is too slow
- booking reminders
- moderation outcome notifications

### What We Are Intentionally Not Adding Yet
- Kafka
- Redis unless abuse/performance is already proven

### Technical Risks
- lost jobs
- retry storms
- unclear message schemas
- inconsistent status updates

### Key Technical Decisions
- use RabbitMQ for jobs
- keep service HTTP boundaries where synchronous reads are still clearer
- move heavy non-blocking work out of request path

### Testing
- queue publish and consume
- failed worker retry behavior
- notification delivery path
- comment moderation async update path

### What You Should Be Able To Explain After Sprint 6
- why RabbitMQ came before Kafka
- what background jobs were moved off the request path
- why async processing improved user-facing performance

---

## Sprint 7: DevOps Foundation

### PM Outcome
The product is easier to run, demo, and validate consistently.

### Engineering Outcome
The platform starts looking operationally serious.

### Services Involved
- all current services

### What We Build
- clean Dockerfiles for all services
- hardened `docker-compose.yml`
- health endpoints
- structured logs
- correlation IDs
- GitHub Actions for lint, test, and build

### Infra Introduced This Sprint
- CI/CD basics
- health checks
- log structure improvements

### Why DevOps Comes Here
Because now the app is large enough that:
- local orchestration matters
- reproducibility matters
- debugging matters
- future deployment is realistic

### What We Are Intentionally Not Adding Yet
- Redis unless needed now
- Kafka
- full cloud monitoring stack
- DNS

### Technical Risks
- container config drift
- inconsistent env handling
- weak observability across services

### Key Technical Decisions
- Docker Compose remains the primary local orchestration path
- correlation IDs begin at gateway and flow through services

### Testing
- local full-stack startup
- CI checks
- health endpoint validation
- end-to-end smoke flows

### What You Should Be Able To Explain After Sprint 7
- how the local microservice environment runs
- how logs and health checks help debug distributed systems
- why DevOps was layered in after product workflows existed

---

## Sprint 8: Load Testing, Redis, Rate Limiting, Deployment, DNS

### PM Outcome
The product becomes safer and more deployment-ready.

### Engineering Outcome
We use evidence from traffic and abuse risk to justify platform protections.

### Services Involved
- `api-gateway`
- hot-path services identified by load test

### What We Build
- load tests for auth, booking, counselor listing, comments
- bottleneck review
- `Redis` if justified
- gateway rate limiting if justified
- first cloud deployment target
- environment configuration for deployed environments
- domain setup planning
- DNS setup after deployment target is stable

### Infra Introduced This Sprint
- `Redis`
- rate limiting
- deployment environment
- `DNS`

### Why Redis Comes Here
Because by now we can identify:
- hot read paths
- abuse-prone endpoints
- where fast ephemeral state actually helps

### Why Rate Limiting Comes Here
Because abuse prevention is meaningful once:
- auth endpoints exist
- comment endpoints exist
- the app is closer to real exposure

### Why DNS Comes Here
Because DNS only makes sense after:
- there is something real deployed
- environments are defined
- routing targets are stable enough

### What Redis Can Be Used For
- rate limiting counters
- caching counselor listing results
- short-lived state or hot-path optimizations

### What We Are Intentionally Not Adding Yet
- Kafka unless multiple consumers now clearly need event streams

### Technical Risks
- caching stale data
- rate limits that hurt real users
- deploying too early without enough health validation

### Key Technical Decisions
- Redis is added because of measured need, not because it is fashionable
- DNS is a deployment concern, not an early architecture concern

### Testing
- k6 or equivalent load tests
- rate limiting validation
- cache hit/miss verification
- deployed environment smoke checks

### What You Should Be Able To Explain After Sprint 8
- why Redis was delayed
- how rate limiting fits gateway responsibilities
- why DNS belongs in a deployment sprint, not a foundation sprint
- what load tests taught us

---

## Sprint 9: Kafka and Event Streaming

### PM Outcome
The platform evolves from app behavior to platform behavior.

### Engineering Outcome
We introduce event streaming only after there are real multi-consumer events.

### Services Involved
- `booking-service`
- `community-service`
- `moderation-service`
- `notification-service`
- any analytics or audit consumer

### What We Build
- `Kafka`
- key domain events such as:
  - `user.registered`
  - `booking.created`
  - `comment.submitted`
  - `comment.moderated`
- at least one consumer beyond the originating service
- basic analytics or audit event flow

### Infra Introduced This Sprint
- `Kafka`
- event publishing and consuming

### Why Kafka Comes Here
Because Kafka is not for simple background jobs.
Kafka is for:
- platform-wide event sharing
- multiple consumers
- streaming architecture evolution

By now, the system finally has enough maturity to justify that.

### What Kafka Does Not Replace
Kafka does not replace RabbitMQ for job execution.

RabbitMQ still handles:
- “please do this task”

Kafka handles:
- “this event happened”

### Technical Risks
- using Kafka where HTTP or RabbitMQ is simpler
- weak event contracts
- event ordering assumptions

### Key Technical Decisions
- use Kafka only for events with multiple consumers
- keep job execution and event streaming conceptually separate

### Testing
- event publish path
- consumer processing path
- replay or durability assumptions as needed

### What You Should Be Able To Explain After Sprint 9
- the difference between RabbitMQ and Kafka
- why Kafka was added later
- what events made the platform event-driven

---

## Sprint 10: Refinement, Documentation, and Interview Readiness

### PM Outcome
The project is polished enough to present confidently.

### Engineering Outcome
The system design story, tradeoffs, and architecture evolution are all clear and defensible.

### Services Involved
- all

### What We Build
- final bug fixes
- architecture diagrams
- project write-up
- decision log cleanup
- portfolio narrative
- interview question prep

### Infra Introduced This Sprint
- none required, this is a refinement sprint

### Why This Sprint Matters
A strong project is not only built.
It is also explained clearly.

### What You Should Be Able To Explain After Sprint 10
- the entire architecture from frontend to infra
- why each service exists
- why each technology was introduced when it was
- what tradeoffs were made
- how the system evolved

---

## Technology Timeline Summary

### From Day One
- API Gateway
- PostgreSQL
- microservices
- Docker Compose locally

### Mid Build
- moderation-service
- notification-service
- RabbitMQ

### After System Stress and Ops Needs
- DevOps hardening
- health checks
- CI/CD
- logs
- load testing
- Redis
- rate limiting
- deployment
- DNS

### Late Platform Evolution
- Kafka
- event-streaming consumers

## What Not To Do Too Early
- do not add Kafka before real event-streaming needs
- do not add Redis before hot paths or abuse risks are clear
- do not add rate limiting before public or abuse-prone endpoints exist
- do not add DNS before deployment is stable
- do not split too many services before the learning value is clear

## How To Use This Doc

### If you want to know what to do next
Use this doc with `EPICS_AND_SPRINTS.md`

### If you want to know why a technology appears in a certain sprint
Use this doc with `DECISION_FRAMEWORK.md`

### If you want to know how to explain the evolution later
Use this doc with `PROJECT_NARRATIVE.md`

## Final Senior Engineer Advice
The right question is almost never:
"How can we add more advanced tools?"

The right question is:
"What problem has the current product and architecture created, and what is the simplest strong next step?"

That is the mindset this sprint plan is built around.
