# Safe Mind Full PRD

## Document Status
- Owner: Product + Engineering
- Status: Draft v1
- Planning Horizon: 8-week flagship portfolio project
- Build Style: MVP first, then scale toward production-grade architecture

## Product Summary
Safe Mind is a culturally-aware mental-health support platform designed for international students studying abroad. The product helps students find support that feels relevant to their language, cultural background, timezone, and life situation.

This project is also intentionally designed as a portfolio system that demonstrates strong product thinking, backend engineering, AI integration, distributed systems design, DevOps maturity, and operational thinking.

## Problem Statement
International students often face:
- loneliness and homesickness
- culture shock
- academic stress
- visa and immigration stress
- lack of culturally-aware support
- difficulty finding trusted counselors or safe peer spaces

Existing solutions often treat all users the same and do not create enough trust, personalization, or safety for vulnerable students.

## Product Vision
Create a trusted support platform where international students can:
- discover counselors who understand their context
- book support sessions easily
- join safe community discussion spaces
- receive AI-assisted safety protections in social features
- access helpful resources before problems escalate

## Product Goals
- Deliver a polished and believable end-to-end user experience
- Teach real engineering concepts through meaningful product features
- Create strong interview-ready technical and product narratives
- Evolve from MVP to advanced platform using disciplined architectural milestones

## Non-Goals for Initial Release
- replacing licensed mental-health providers
- full telehealth compliance workflows
- real emergency response operations
- complex university procurement or multi-tenant enterprise setup

## Personas

### 1. International Student
Needs emotionally safe support, trusted counselors, flexible booking, and community belonging.

### 2. Counselor
Needs a discoverable profile, clear availability management, and respectful engagement tools.

### 3. Admin / Trust and Safety Reviewer
Needs review queues, moderation visibility, and decision controls.

### 4. University Partner
Future persona focused on anonymized insights, adoption, and support trends.

## Core User Problems

### Student Problems
- "I do not know where to find support that understands my background."
- "I need help, but I do not want to feel judged or misunderstood."
- "I want community, but online spaces can become harmful."

### Counselor Problems
- "I need the right students to find me based on fit, not just random browsing."
- "I need booking and communication workflows that are simple."

### Admin Problems
- "I need to protect the platform from harmful comments without reviewing everything manually."

## Success Metrics

### Product Metrics
- profile completion rate
- counselor match click-through rate
- booking conversion rate
- comment approval vs rejection rate
- admin resolution time for escalated comments

### Platform Metrics
- API latency
- moderation queue processing time
- worker failure rate
- notification success rate
- page load performance

### Learning / Portfolio Metrics
- owner can explain every architecture decision
- owner can explain at least 3 major tradeoffs
- owner can discuss one real load-testing result
- owner can discuss one reliability issue and mitigation

## Functional Scope

### MVP
- auth and role-based access
- student profiles
- counselor profiles
- matching engine
- booking and scheduling
- community posts
- comments and replies
- AI-assisted comment moderation
- admin moderation dashboard
- notifications

### Phase 2
- RabbitMQ for async moderation and notifications
- Redis caching and rate limiting
- better analytics
- deployment and CI/CD
- structured logging and tracing basics
- load testing

### Phase 3
- API Gateway
- service extraction from modular monolith
- Kafka event streaming
- dead-letter queues
- retries and idempotency
- audit logs
- richer observability

### Phase 4
- anonymous peer spaces
- mood check-ins
- crisis language workflows
- recommendation engine improvements
- multilingual moderation
- university partner dashboard

## Core Requirements

### Authentication and Access
- users can sign up and log in securely
- roles must exist for student, counselor, and admin
- protected routes must be enforced

### Profile and Matching
- students can define preferences and support needs
- counselors can define languages, specialties, and availability
- system can rank counselors based on match quality

### Booking
- students can request bookings
- counselors can manage availability
- bookings can be canceled or rescheduled

### Community
- users can create posts
- users can comment and reply
- community content must be moderated before or during publication flow

### AI Moderation
- system must detect harmful content
- system must support warning or rewrite suggestion flows
- system must support escalation to admin review
- moderation decisions must be recorded

### Admin Review
- admins can review flagged comments
- admins can see the reason a comment was flagged
- admins can override AI decisions

### Notifications
- users receive booking reminders and moderation updates
- notification delivery should not block user-facing requests

## Non-Functional Requirements
- clear modular boundaries from day one
- production-style error handling
- auditability for moderation decisions
- observability hooks for future debugging
- load-testable architecture
- secure defaults

## Technical Strategy

### Frontend Strategy
- one frontend application
- role-based dashboards
- clean user flows for student, counselor, and admin

### Backend Strategy
- start as a modular monolith
- separate domain modules clearly
- introduce message-driven workflows before splitting to microservices
- extract services only when boundaries are proven

### AI Strategy
- use AI where human safety and moderation quality benefit
- combine rule-based checks and AI checks
- log confidence and outcome
- design for fallback when AI is slow or unavailable

### DevOps Strategy
- containerized local development
- CI for validation
- health checks and structured logs
- observability layered in before scale features
- performance testing before architectural expansion

## Risks
- scope creep from trying to build too many advanced features too early
- forcing microservices before domain boundaries are understood
- overusing AI where simpler deterministic logic is enough
- under-investing in deployment and observability

## Product Recommendation
The project should be built in stages:
- first prove the product experience
- then harden async workflows
- then add DevOps and load testing
- then add API gateway and microservice extraction
- then add Kafka and advanced platform capabilities

This sequence is important because it teaches architecture through real need instead of résumé theater.
