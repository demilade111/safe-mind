# Safe Mind PM to Engineering Flow

## Why This File Exists
This file makes the project feel more natural:

- PM says what the user or business needs
- we talk through the scenario together
- engineering responds with the simplest strong design
- we build it
- we review whether the system now needs more architecture

This is the correct order.

## The Real Flow

### Step 1: PM Defines the Need
We begin with:
- the sprint goal
- the user story
- the acceptance criteria

Docs:
- `EPICS_AND_SPRINTS.md`
- `PM_USER_STORIES.md`

Questions we ask:
- who is the user?
- what are they trying to do?
- why does this matter?
- what should happen when it works?

## Step 2: Scenario Walkthrough
Before coding, we tell the story of the flow.

Example:
"A student logs in, opens counselor recommendations, selects one, and books a session."

We then break it down:
- what page starts the flow?
- what data is needed?
- what backend module supports it?
- what can fail?
- what validation is needed?

This step is important because it keeps architecture grounded in the real product flow.

## Step 3: Engineering Responds
Only after the PM need and scenario are clear do we ask:

- what is the simplest implementation that works well?
- should this stay in the modular monolith?
- does this need a queue?
- does this need caching?
- does this need rate limiting?
- does this need a new service?

Docs:
- `ENGINEERING_ROADMAP.md`
- `DECISION_FRAMEWORK.md`

This is where I act as the senior engineer.
I should not just tell you the architecture. I should walk through the reasoning with you.

## Step 4: Build the Feature
Now we build:
- frontend flow
- backend logic
- database changes
- validations
- error handling

We keep the implementation as simple as possible while still clean and future-friendly.

## Step 5: Review the System
After the feature works, we ask:
- what pain appeared?
- what got slow?
- what got repetitive?
- what is hard to scale?
- what is hard to reason about?

This is the moment where engineering can justify the next step.

## Example Flow 1: Sprint 1 Auth

### PM Need
Users need to sign up, log in, and access the right parts of the platform by role.

### Scenario
A student creates an account, logs in, and lands in the student dashboard.

### Engineering Response
Use:
- frontend auth pages
- backend auth module
- PostgreSQL user table
- role field
- protected routes

Do not use yet:
- Redis
- RabbitMQ
- API Gateway
- Kafka

Why:
No current problem requires them.

## Example Flow 2: Sprint 5 Moderation

### PM Need
Users should be able to comment safely, and admins should be able to review harmful content.

### Scenario
A student writes a comment on a community post. The system checks whether it is harmful. If it is risky, the student is warned or the comment is escalated for admin review.

### Engineering Response
Start with:
- comment model
- moderation status
- rule checks
- AI moderation logic
- admin review page

Then ask:
- is the request too slow?
- should moderation run asynchronously?

If yes:
- add RabbitMQ

Why now:
There is finally a real background-processing use case.

## Example Flow 3: Later Rate Limiting

### PM Need
Protect the platform from abuse and spam.

### Scenario
Bad actors spam comment creation or brute-force login.

### Engineering Response
Add rate limiting on:
- login
- signup
- comment creation

Maybe use Redis for counters if needed.

Why not earlier:
Because we add abuse protection when abuse risk becomes meaningful, not just because rate limiting sounds advanced.

## How You Should Use This With the Other Docs

### If you want to know what the product needs
Use:
- `EPICS_AND_SPRINTS.md`
- `PM_USER_STORIES.md`

### If you want to know how engineering should respond
Use:
- `PM_TO_ENGINEERING_FLOW.md`
- `ENGINEERING_ROADMAP.md`

### If you want to know why a tool is being chosen
Use:
- `DECISION_FRAMEWORK.md`

### If you want to know how to explain it later
Use:
- `PROJECT_NARRATIVE.md`

## Senior Engineer Working Style
The senior engineer should not behave like this:
"We need Kafka because advanced projects use Kafka."

The senior engineer should behave like this:
"Here is the PM need. Here is the user scenario. Here is the simplest design. Here is the point where the current design stops being enough. Here is why this next tool becomes justified."

That is the behavior we want through the whole project.
