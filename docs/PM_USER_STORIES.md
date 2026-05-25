# Safe Mind PM User Stories

## Story Writing Rules
- Each story should map to user value
- Each story should be small enough to complete inside a sprint
- Each story should have clear acceptance criteria

## Epic 1: Authentication and Identity

### Story 1.1
As a student, I want to create an account so that I can access support features.

Acceptance Criteria:
- sign-up form accepts valid email and password
- duplicate emails are rejected
- successful sign-up creates a user with `student` role
- user is redirected into the authenticated app

### Story 1.2
As a counselor, I want to create an account so that I can offer support services.

Acceptance Criteria:
- counselor sign-up path exists
- counselor role is stored correctly
- role-specific onboarding can begin after sign-up

### Story 1.3
As the system, I want to protect role-restricted routes so that only the right users can access them.

Acceptance Criteria:
- admin pages reject non-admin users
- student-only pages reject non-students where appropriate
- protected API endpoints enforce authorization

## Epic 2: Profiles and Matching

### Story 2.1
As a student, I want to complete my profile so that the platform can recommend relevant counselors.

Acceptance Criteria:
- student can save language, country, timezone, school, and support preferences
- saved profile data appears correctly when revisiting the page

### Story 2.2
As a counselor, I want to create a discoverable profile so that students can evaluate my fit.

Acceptance Criteria:
- counselor can save specialties, languages, region familiarity, and availability summary
- counselor profile is visible in search/browse results

### Story 2.3
As a student, I want to see recommended counselors so that I can find support more quickly.

Acceptance Criteria:
- recommendation list exists
- ranking uses at least language, timezone overlap, and specialty match
- empty state is handled gracefully

## Epic 3: Booking

### Story 3.1
As a student, I want to book a session with a counselor so that I can receive support.

Acceptance Criteria:
- student can choose an available slot
- booking is saved successfully
- booking appears in student dashboard

### Story 3.2
As a counselor, I want to manage my availability so that students can book appropriate times.

Acceptance Criteria:
- counselor can define available slots
- unavailable time cannot be booked
- schedule conflicts are prevented

### Story 3.3
As a student, I want to cancel or reschedule a session so that I can adapt to schedule changes.

Acceptance Criteria:
- booking can be canceled
- booking can be moved to a new valid slot
- the updated state is visible in both student and counselor views

## Epic 4: Posts and Comments

### Story 4.1
As a student, I want to create a support post so that I can share what I am experiencing.

Acceptance Criteria:
- user can create a titled post with body content
- post appears in feed after creation
- post detail page is viewable

### Story 4.2
As a user, I want to comment on a post so that I can engage in discussion.

Acceptance Criteria:
- comment can be submitted
- comment appears according to moderation state
- comment is associated with the correct post

### Story 4.3
As a user, I want to reply to another comment so that threads remain organized.

Acceptance Criteria:
- replies attach to parent comments
- nested thread structure displays correctly

## Epic 5: AI Moderation

### Story 5.1
As a student, I want the platform to warn me if my comment may be harmful so that I can improve it before posting.

Acceptance Criteria:
- harmful comments can trigger a warning state
- at least one rewrite suggestion is available for eligible cases
- user receives clear feedback

### Story 5.2
As an admin, I want to review flagged comments so that unsafe content is not left unresolved.

Acceptance Criteria:
- flagged comment queue exists
- admin can approve, reject, or escalate
- moderation reason is visible

### Story 5.3
As the system, I want to record moderation outcomes so that decisions are auditable.

Acceptance Criteria:
- moderation decisions persist in storage
- decision source is tracked
- timestamps are recorded

## Epic 6: Notifications and Async Workflows

### Story 6.1
As a user, I want reminders for upcoming bookings so that I do not miss sessions.

Acceptance Criteria:
- reminder job can be created
- reminder delivery status is tracked

### Story 6.2
As a user, I want updates about my moderated comments so that I know whether they are visible.

Acceptance Criteria:
- approved, rejected, or needs-edit results trigger notifications
- user can view the outcome in the app

### Story 6.3
As the system, I want moderation jobs to run asynchronously so that user-facing requests stay fast.

Acceptance Criteria:
- moderation work is queued
- job consumer processes queued work
- failure cases are retried or logged

## Epic 7: DevOps and Reliability

### Story 7.1
As a developer, I want to start the stack locally with minimal setup so that delivery stays fast.

Acceptance Criteria:
- local startup path is documented
- containers can run the required components

### Story 7.2
As a developer, I want health endpoints and logs so that I can debug failures quickly.

Acceptance Criteria:
- health endpoint exists
- logs include request identifiers or correlation IDs

### Story 7.3
As the team, we want load-test results so that we understand system bottlenecks before scaling claims.

Acceptance Criteria:
- at least one core path is load tested
- findings are documented
- at least one improvement action is identified

## Epic 8: Gateway and Architecture Evolution

### Story 8.1
As the platform, I want requests routed through an API Gateway so that cross-cutting concerns stay centralized.

Acceptance Criteria:
- gateway forwards requests correctly
- auth or rate-limiting concern is handled centrally

### Story 8.2
As the system, I want event publishing for key platform actions so that multiple services can react independently.

Acceptance Criteria:
- at least one key domain event is published
- at least one downstream consumer handles the event

### Story 8.3
As an engineer, I want clear extraction boundaries so that modules can become services safely.

Acceptance Criteria:
- extraction plan is documented
- service ownership boundaries are explicit
