# Safe Mind Project Guide

## What This Project Is
Safe Mind is a full-stack, microservices-first mental-health support platform for international students.

It is being designed as both:
- a meaningful product
- a resume-grade systems project

The product goal is to help international students:
- find culturally relevant counselors
- book support sessions
- join safe community discussions
- interact in a platform with AI-assisted moderation and trust/safety workflows

The engineering goal is to learn and demonstrate:
- microservices from the beginning
- API Gateway design
- PostgreSQL data modeling
- service boundaries
- RabbitMQ for background jobs
- Redis for caching and rate limiting when justified
- Kafka for event streaming when justified
- DevOps, Docker, CI/CD, observability, and load testing

## What We Are Building

### User Roles
- `student`
- `counselor`
- `admin`

### Core Product Capabilities
- authentication and role-based access
- student and counselor profiles
- counselor discovery and matching
- booking and scheduling
- community posts and comments
- AI-assisted moderation
- admin moderation workflows
- notifications

### Advanced Platform Capabilities
- RabbitMQ for background job processing
- Redis for cache and rate limiting support
- Kafka for multi-consumer event streaming
- Docker and Docker Compose
- CI/CD
- health checks and structured logging
- load testing
- deployment and DNS

## Product Direction
This is not meant to be a generic therapy directory.

The unique angle is:
- international students
- cultural relevance
- safer social/community experiences
- strong trust and safety
- AI used in an operationally meaningful way

## Engineering Direction
We are intentionally choosing:
- microservices from the start
- but a beginner-safe number of services

We are intentionally not choosing:
- too many tiny services from day one
- Kafka from day one
- Redis from day one
- RabbitMQ from day one
- production-scale complexity before the app earns it

## Initial Service Plan

### Start-of-project services
- `api-gateway`
- `auth-service`
- `user-service`
- `booking-service`
- `community-service`

### Later services
- `moderation-service`
- `notification-service`

### Later infrastructure
- `rabbitmq`
- `redis`
- `kafka`

## How The Project Evolves

### Early Phase
Build identity and core flows:
- signup
- login
- roles
- profiles
- counselor discovery
- booking

### Middle Phase
Build social and safety flows:
- posts
- comments
- moderation
- admin review
- notifications

### Later Phase
Build async, performance, and platform capabilities:
- RabbitMQ
- load testing
- Redis
- rate limiting
- deployment
- DNS
- Kafka

## Important Architecture Principle
We are not trying to design the final perfect system on day one.

We are building:
- a good system for the current stage
- with boundaries clean enough to evolve later

That means redesign later is expected in some areas.
That is not failure.
That is controlled architectural evolution.

## What Sprint 1 Means
Sprint 1 is not the full product.

Sprint 1 is the `Foundation and Identity` sprint.

It covers:
- user signup
- user login
- role-based access
- redirection to profile setup
- local microservice foundation

The first story inside Sprint 1 is:
- “As a student, I want to create an account so that I can access support features.”

Current agreed product decisions for that first flow:
- one shared signup form
- signup fields: `email`, `password`, `role`
- after signup: go to `profile setup`

## How To Use The Docs

This repo has many docs because they solve different problems.

You should not try to use all of them at once.

### Use order
1. `START_HERE.md`
2. `SPRINT_EXECUTION_PLAN.md`
3. `PM_USER_STORIES.md`
4. `PM_TO_ENGINEERING_FLOW.md`
5. `ENGINEERING_ROADMAP.md`
6. `DECISION_FRAMEWORK.md`
7. `PROJECT_NARRATIVE.md`
8. `CLAUDE_HANDOFF.md`

## What Each Doc Does

### `START_HERE.md`
The operating guide.
Use this first when opening the project.

### `SPRINT_EXECUTION_PLAN.md`
The detailed senior-engineer execution plan.
This is the best doc for understanding:
- what sprint we are in
- what should be built in that sprint
- when gateway, RabbitMQ, Redis, Kafka, DevOps, deployment, and DNS appear

### `EPICS_AND_SPRINTS.md`
The higher-level sprint and epic breakdown.
Useful for roadmap orientation.

### `PM_USER_STORIES.md`
The PM requirements doc.
Use it to understand:
- what the user needs
- what the acceptance criteria are

### `PM_TO_ENGINEERING_FLOW.md`
The bridge between PM and engineering.
Use it to walk through:
- the scenario
- what the user is doing
- how engineering should respond

### `ENGINEERING_ROADMAP.md`
The engineering sequencing doc.
Use it to understand:
- what technical step should come next
- why some infrastructure is delayed

### `DECISION_FRAMEWORK.md`
The tradeoff and architecture decision doc.
Use it to answer:
- why Postgres
- why API Gateway now
- why RabbitMQ later
- why Redis later
- why Kafka later
- when to create a new service

### `FEATURES.md`
Feature inventory and scope guardrails.

### `USER_STORIES.md`
Simpler user-centered stories for understanding product flows.

### `PRD_FULL.md`
The full product requirements document and long-term vision.

### `PROJECT_NARRATIVE.md`
The interview/project explanation doc.
Use it later to explain:
- what was built
- why it was built this way
- what tradeoffs were made

### `CLAUDE_HANDOFF.md`
The quick resume/context file for another AI or future session.

## Working Flow

### PM-first flow
1. identify the current sprint
2. identify the current story
3. clarify the user flow

### Engineering-second flow
4. decide which service owns it
5. decide what data is needed
6. decide whether the current architecture is enough
7. decide whether new infrastructure is justified

### Build flow
8. implement
9. test
10. confirm sprint criteria
11. move to next sprint

## Technology Timing

### Day one
- microservices
- API Gateway
- PostgreSQL

### Later
- RabbitMQ when background jobs become real
- Redis when performance or rate limiting needs are proven
- Kafka when several services need the same events
- DNS only after deployment is stable

## What Claude Should Know

### Current state
- repo contains planning docs only
- no application code has been committed in this workspace yet
- the team paused while moving from planning into Sprint 1 implementation

### Current product decisions already made
- microservices from the start
- Express preferred for implementation
- Sprint 1 starts with student signup flow
- shared signup form with role selection
- post-signup redirect should go to profile setup

### Current teaching style requirement
The user does not want the assistant to jump too far into solution mode.

The preferred collaboration style is:
- start with the current user story
- think through the scenario together
- move from PM to engineering naturally
- then decide folders, files, services, and code

### Current immediate next step
Resume at:
- `Sprint 1`
- `Story 1: student signup`

Start by discussing the story and scenario, then translate that into engineering structure.

## If Another AI Takes Over
Do not start by proposing Kafka, Redis, RabbitMQ, or overbuilt architecture.

Start by:
- confirming Sprint 1
- confirming the student signup story
- walking through the signup scenario
- then designing the simplest microservices implementation for that story

## Final Summary
This project is a structured, documentation-driven build of a microservices-first platform.

The user wants:
- clear sprint boundaries
- PM-to-engineering flow
- strong technical reasoning
- interview-ready tradeoffs
- help learning systems step by step

Everything in this repo should support that goal.
