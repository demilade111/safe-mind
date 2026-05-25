# Safe Mind Claude Handoff

## Project Name
Safe Mind

## Project Summary
Safe Mind is a resume-grade full-stack platform for international students seeking culturally-aware mental-health support. The project is intentionally designed to teach product thinking, backend architecture, AI integration, distributed systems, DevOps, and performance testing.

The first build should focus on a strong one-week MVP that is realistic to complete and easy to explain in interviews. The long-term direction is a production-style system with AI-assisted moderation, async workflows, observability, and load testing.

## Primary Goal
Build a polished MVP in one week that demonstrates:
- full-stack engineering
- strong system design thinking
- practical AI integration
- clean backend architecture
- DevOps maturity
- interview-ready project depth

## Core Product Idea
International students often struggle with loneliness, culture shock, academic stress, visa stress, and lack of culturally-aware support. Safe Mind helps them:
- discover relevant counselors
- book support sessions
- participate in safe community discussions
- receive moderation-protected support content

## MVP Scope

### Must Have
- authentication and role-based access
- student profiles
- counselor profiles
- counselor matching
- booking and scheduling
- community posts
- comments and replies
- AI-assisted comment moderation
- admin moderation dashboard
- notifications

### Nice to Have
- dashboard polish
- search and filtering
- better analytics for admins
- reporting content

### Out of Scope for Week One
- full microservice split
- Kafka-first architecture
- real-time chat
- anonymous support rooms
- mood tracking
- university dashboard
- advanced cloud infrastructure

## Suggested Technical Direction

### Frontend
- Next.js
- TypeScript
- Tailwind CSS

### Backend
- NestJS or Spring Boot
- REST APIs
- modular service boundaries even if implemented as one deployable backend first

### Data and Infra
- PostgreSQL
- Redis
- RabbitMQ for async moderation and notifications
- Docker Compose for local orchestration

### AI
- AI moderation for comments
- rewrite suggestions for harmful comments
- optional crisis-language detection later

### DevOps
- Dockerized services
- GitHub Actions CI
- structured logging
- health checks
- basic load testing with k6

## Recommended Build Strategy
Do not start with many microservices. Start with a clean modular monolith and evolve toward service extraction later.

Why:
- faster to finish in one week
- easier to debug
- easier to reason about core domain logic
- still lets the project teach service boundaries clearly

## Feature Breakdown

### Student Features
- sign up and log in
- manage profile
- browse counselors
- receive counselor matches
- book and manage appointments
- create posts
- add comments and replies
- receive notifications

### Counselor Features
- create profile
- define specialties and availability
- manage bookings

### Admin Features
- review flagged comments
- approve, reject, or escalate moderation decisions
- inspect moderation reasons

## AI Moderation Flow
1. User submits a comment.
2. Backend stores it as `PENDING`.
3. Moderation job is sent to RabbitMQ.
4. Moderation worker performs rule-based checks and AI evaluation.
5. Result is stored as `APPROVED`, `REJECTED`, `NEEDS_EDIT`, or `ESCALATED`.
6. User is notified if their comment needs revision or is rejected.
7. Admin reviews escalated cases.

## Why This Project Is Strong
- real user problem
- domain-specific matching logic
- AI used in a meaningful workflow
- async processing with queues
- clear path to microservices
- strong frontend and backend scope
- DevOps and load-testing story

## Concepts the Builder Should Learn
- auth and RBAC
- relational data modeling
- service boundaries
- async job processing
- RabbitMQ fundamentals
- Kafka later for event streaming
- caching with Redis
- idempotency
- retries and dead-letter queues
- observability basics
- Docker and CI/CD
- load testing and bottleneck analysis

## Interview Talking Points To Preserve
- why modular monolith first instead of microservices first
- why RabbitMQ fits moderation jobs
- difference between RabbitMQ and Kafka
- how AI moderation is made reliable
- how comment safety decisions are audited
- how load testing exposed bottlenecks
- how the system could evolve to production scale

## One-Week Delivery Plan

### Day 1
- finalize features and user stories
- choose stack
- scaffold frontend and backend
- set up auth and database

### Day 2
- build student and counselor profiles
- build matching flow

### Day 3
- build booking flow
- build posts and comments

### Day 4
- add AI moderation pipeline
- add admin review workflow

### Day 5
- add notifications
- polish frontend
- improve error handling

### Day 6
- add Docker setup
- run load tests
- inspect performance bottlenecks

### Day 7
- deploy
- refine documentation
- write resume bullets
- prepare interview explanations

## Open Decisions
- choose backend stack: `NestJS` vs `Spring Boot`
- choose auth method: custom JWT vs managed auth
- decide whether RabbitMQ is week-one required or phase-two
- decide whether notifications are email, in-app, or both

## Immediate Next Step
Turn the current feature docs into:
- exact page list
- exact API list
- exact database schema
- exact one-week build checklist

This project should be built with the goal that the owner can explain every major technical decision confidently in interviews.

## Documentation Guide
The most important docs for a future assistant are:
- `PROJECT.md`: full explanation of the project, current direction, and how all docs fit together
- `START_HERE.md`: operating guide for using the docs
- `SPRINT_EXECUTION_PLAN.md`: detailed sprint-by-sprint execution plan
- `PM_USER_STORIES.md`: PM requirements and acceptance criteria
- `PM_TO_ENGINEERING_FLOW.md`: how to move from user story to engineering response
- `ENGINEERING_ROADMAP.md`: when to add technical complexity
- `DECISION_FRAMEWORK.md`: tradeoff reasoning for services and infrastructure
- `PROJECT_NARRATIVE.md`: how to explain the system later

## Current Status
- Planning docs are complete and extensive
- Implementation has not yet meaningfully started in this workspace
- The user wants to begin with Sprint 1 in a PM-first, scenario-based collaboration style
- The user chose `Express` for implementation
- The first flow to build is student signup
- Agreed signup decisions:
  - one shared signup form
  - fields: `email`, `password`, `role`
  - redirect to `profile setup` after signup

## Important Collaboration Style
Do not jump directly into heavy implementation or architecture dumping.

Preferred style:
1. identify current sprint
2. identify current story
3. think through the user scenario together
4. move into engineering response
5. then design files, services, APIs, and code

The user explicitly wants to think through the story first instead of being flooded with solutions too early.
