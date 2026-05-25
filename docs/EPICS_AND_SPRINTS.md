# Safe Mind Epics and Sprint Plan

## Planning Model
- Sprint Length: 1 week
- Total Roadmap: 8 sprints
- Delivery Style: each sprint ends with a demoable outcome
- Team Lens: PM defines user value, Engineering defines delivery order and technical readiness

## Epic List

### Epic 1: Product Foundation and User Identity
Goal:
Create the base product shell, user roles, and initial data model.

Value:
Without identity and role separation, nothing else is credible.

Includes:
- project setup
- auth
- RBAC
- profile models
- environment setup

### Epic 2: Counselor Discovery and Matching
Goal:
Help students find counselors who feel relevant and trustworthy.

Value:
This is a core differentiator of the product.

Includes:
- counselor browsing
- counselor profiles
- matching logic
- filtering and ranking

### Epic 3: Booking and Scheduling
Goal:
Turn discovery into real support actions.

Value:
This creates the first complete product loop.

Includes:
- availability
- session booking
- rescheduling
- reminders

### Epic 4: Community and Commenting
Goal:
Create community support spaces where students can share and respond.

Value:
This creates emotional stickiness and sets up the moderation system.

Includes:
- posts
- comments
- replies
- categories

### Epic 5: AI Safety and Moderation
Goal:
Protect the community using AI-assisted moderation and review workflows.

Value:
This is a standout differentiator and a strong interview talking point.

Includes:
- moderation rules
- AI evaluation
- rewrite suggestions
- admin moderation queue
- moderation decision logs

### Epic 6: Async Platform Workflows and Notifications
Goal:
Move heavy or non-blocking tasks off the request path.

Value:
Introduces distributed-systems concepts in a meaningful way.

Includes:
- RabbitMQ integration
- notification jobs
- moderation jobs
- retries
- dead-letter queue design

### Epic 7: DevOps, Observability, and Performance
Goal:
Make the platform operable, testable, and measurable.

Value:
This is where the project becomes production-style rather than just feature-complete.

Includes:
- Docker and Compose
- GitHub Actions
- structured logs
- correlation IDs
- health endpoints
- metrics
- load testing

### Epic 8: Platform Evolution to Microservices and Gateway
Goal:
Evolve the architecture from modular monolith to service-oriented platform.

Value:
This creates the advanced system design story.

Includes:
- API Gateway
- service extraction strategy
- Kafka events
- Redis
- tracing improvements

## Sprint Plan

### Sprint 1: Product Foundation
PM Outcome:
Users can sign up, log in, and land in the correct role-based experience.

Engineering Outcome:
We establish the repo structure, auth model, base schema, and local development flow.

Stories:
- as a student, I can sign up and log in
- as a counselor, I can sign up and log in
- as an admin, I can access protected admin routes
- as the system, I can enforce role-based access

Technical Deliverables:
- frontend scaffold
- backend scaffold
- auth module
- user table and role model
- base layout and protected routing

Exit Criteria:
- auth works end to end
- role-based routing works
- local database and app run reliably

### Sprint 2: Profiles and Matching
PM Outcome:
Students can create profiles and discover relevant counselors.

Engineering Outcome:
We model the core domain properly and implement first-pass ranking logic.

Stories:
- as a student, I can complete my profile
- as a counselor, I can create a profile with specialties and languages
- as a student, I can view recommended counselors

Technical Deliverables:
- student profile module
- counselor profile module
- matching algorithm v1
- counselor search and filter APIs

Exit Criteria:
- profile creation works
- match recommendations render in UI
- matching logic is explainable and testable

### Sprint 3: Booking Workflow
PM Outcome:
Students can book support sessions with counselors.

Engineering Outcome:
We deliver the first transactional workflow with schedule logic.

Stories:
- as a student, I can book a session
- as a student, I can cancel or reschedule
- as a counselor, I can manage availability

Technical Deliverables:
- availability model
- booking APIs
- upcoming appointments UI
- booking validation rules

Exit Criteria:
- bookings persist correctly
- scheduling conflicts are prevented
- student and counselor views are working

### Sprint 4: Community Foundation
PM Outcome:
Users can create posts and participate in discussions.

Engineering Outcome:
We introduce content entities and thread relationships.

Stories:
- as a student, I can create a post
- as a user, I can comment and reply
- as a user, I can browse support discussions

Technical Deliverables:
- posts module
- comments module
- reply threading
- content list/detail pages

Exit Criteria:
- posts and comments work end to end
- thread structure is stable
- moderation-ready status fields exist

### Sprint 5: AI Moderation and Admin Review
PM Outcome:
Unsafe comments are detected and reviewed through a clear workflow.

Engineering Outcome:
We add safety logic, auditability, and admin tooling.

Stories:
- as a student, I get warned if my comment is harmful
- as an admin, I can review flagged comments
- as the system, I can store moderation outcomes

Technical Deliverables:
- moderation service layer
- rule-based screening
- AI moderation integration
- admin review dashboard
- moderation decisions table

Exit Criteria:
- flagged comments are reviewable
- safe comments become visible properly
- rejection and rewrite flows are understandable

### Sprint 6: Async Jobs and Notifications
PM Outcome:
The app feels more responsive and operationally realistic.

Engineering Outcome:
We introduce background job processing and reliable notifications.

Stories:
- as a user, I receive booking reminders
- as a user, I receive comment moderation updates
- as the system, I process moderation asynchronously

Technical Deliverables:
- RabbitMQ integration
- worker consumer for moderation
- worker consumer for notifications
- retry and failure handling design

Exit Criteria:
- background jobs run reliably
- failed jobs are observable
- user-facing requests no longer wait on long-running work

### Sprint 7: DevOps and Load Testing
PM Outcome:
The product is easier to demo, deploy, and discuss as a serious system.

Engineering Outcome:
We add deployment hygiene, observability, and performance evidence.

Stories:
- as a developer, I can run the full stack locally with one setup path
- as a developer, I can see logs and health status clearly
- as the team, we can measure system behavior under load

Technical Deliverables:
- Dockerfiles
- Docker Compose
- health endpoints
- structured logs
- GitHub Actions
- load tests with k6

Exit Criteria:
- the stack is reproducible locally
- CI validates core flows
- at least one load-test report exists with findings

### Sprint 8: API Gateway and Architecture Evolution
PM Outcome:
The platform now resembles a real production architecture roadmap.

Engineering Outcome:
We introduce gateway responsibilities and start extracting mature boundaries.

Stories:
- as the platform, I route requests through a central gateway
- as the system, I manage cross-cutting concerns consistently
- as the team, I can emit platform events for future analytics

Technical Deliverables:
- API Gateway
- rate limiting
- centralized auth checks
- Redis for cache/rate-limit support
- Kafka proof-of-concept event flow
- extraction plan for selected modules

Exit Criteria:
- gateway is functional
- one or more services are separated or separation-ready
- event flow and architecture story are demoable

## Engineering Sequencing Principles
- Do not add API Gateway before basic app flows exist
- Do not add Kafka before there are multiple consumers that need events
- Do not split microservices before domain boundaries are stable
- Add DevOps before scale claims
- Add load testing before optimization claims

## Release Milestones
- Release 1: usable MVP after Sprint 5
- Release 2: async and production-hygiene platform after Sprint 7
- Release 3: advanced architecture showcase after Sprint 8
