# Safe Mind Start Here

## Why This File Exists
You have multiple `.md` files because the project has different layers:
- product planning
- sprint planning
- engineering decisions
- architecture evolution
- interview explanation

That is useful later, but it can feel overwhelming at the beginning.

This file is the one you should open first.

Its job is to tell you:
- which doc is the main one
- which doc to use next
- what to do at the start of a sprint
- what to do during a sprint
- what to do when a technical decision comes up
- how we will work together as product + engineering

## The One Main Rule
Do not try to use all the docs at once.

At any moment, you only need:
- one PM doc telling us what needs to be built
- one engineering doc helping us think through how to build it
- one decision doc if tradeoffs appear

## The Main Flow To Follow
The project should flow like this:

1. PM tells us what needs to be built
2. We talk through the scenario and user flow
3. Engineering helps decide the implementation and architecture
4. We build the feature
5. We review whether the system has earned more complexity

So the order is not:
"start with architecture"

The order is:
"start with product need, then engineering responds to that need"

## What Each Doc Does

### 1. `START_HERE.md`
What it does:
- tells you how to use the rest of the docs
- tells you what to focus on first
- gives the working rhythm for the project

When to use it:
- first
- whenever the project feels confusing again

### 2. `EPICS_AND_SPRINTS.md`
What it does:
- shows the full build order
- breaks the project into sprints
- tells you the goal of each sprint
- tells you what “done” looks like at sprint level

When to use it:
- at the beginning of every sprint
- whenever you want to know what comes next

This is your main PM roadmap.

### 3. `PM_USER_STORIES.md`
What it does:
- turns sprint goals into user stories
- gives acceptance criteria
- helps us define exactly what feature behavior should exist

When to use it:
- after choosing the current sprint
- while building the sprint
- when checking whether a feature is complete

This is your PM detail doc.

### 4. `ENGINEERING_ROADMAP.md`
What it does:
- takes the PM requirement and translates it into engineering sequencing
- explains what we should build first technically
- explains when infrastructure and platform complexity should be introduced
- helps us respond to product needs without over-engineering

When to use it:
- after reading the PM sprint and story docs
- when asking “how should we implement this?”
- when asking “is now the right time to add new architecture?”

This is your engineering response doc.

### 5. `DECISION_FRAMEWORK.md`
What it does:
- explains how to make technical tradeoffs
- helps answer why we picked one tool over another
- gives the logic behind adding a new service or new infrastructure

When to use it:
- when a design decision is not obvious
- when comparing two approaches
- when writing down tradeoffs for interviews

This is your engineering decision doc.

### 6. `FEATURES.md`
What it does:
- shows the product features grouped into `v1`, `v2`, and advanced ideas
- helps protect scope

When to use it:
- when deciding what belongs in the current version
- when preventing feature creep

This is your scope doc.

### 7. `USER_STORIES.md`
What it does:
- gives a simpler narrative set of stories by student, counselor, admin, and system
- helps understand the product from the user point of view

When to use it:
- when you want a simpler, more product-focused view
- when preparing to design screens or flows

This is your user-behavior doc.

### 8. `PRD_FULL.md`
What it does:
- explains the full product vision, problem, personas, goals, and scope
- shows the long-term product direction

When to use it:
- when you want to zoom out
- when you want to remember why the product exists
- when preparing a portfolio write-up

This is your product vision doc.

### 9. `PROJECT_NARRATIVE.md`
What it does:
- helps you explain the project afterward
- gives short, medium, and deep explanations
- helps with interview storytelling

When to use it:
- after building key features
- before interviews
- when writing resume bullets or project summaries

This is your explanation doc.

### 10. `CLAUDE_HANDOFF.md`
What it does:
- gives fast context to another AI or future session
- summarizes what the project is and where it is headed

When to use it:
- when resuming in a new session
- when handing the project over

This is your continuity doc.

### 11. `PRD.md`
What it does:
- lighter product summary from the earlier planning phase

When to use it:
- optional reference

### 12. `ARCHITECTURE.md`
What it does:
- high-level overview of services and infrastructure ideas

When to use it:
- when you want a simple top-down architecture snapshot

### 13. `DEVOPS.md`
What it does:
- outlines the DevOps roadmap

When to use it:
- when the current sprint reaches deployment, observability, or CI/CD work

### 14. `LEARNING_PATH.md`
What it does:
- shows what concepts you are learning through the project

When to use it:
- when you want to connect building work to learning goals

## The Only Workflow You Need

When starting work, use this order:

1. Open `EPICS_AND_SPRINTS.md`
2. Find the current sprint
3. Open `PM_USER_STORIES.md`
4. Talk through the user scenario and what the story means in real life
5. Open `ENGINEERING_ROADMAP.md`
6. Decide the simplest good engineering approach
7. If the tradeoff is tricky, open `DECISION_FRAMEWORK.md`
8. Build the feature
9. After major progress, update your explanation using `PROJECT_NARRATIVE.md`

That is the operating loop.

## How a Sprint Works

Each sprint should follow this rhythm:

### Step 1: Read the Sprint Goal
Open `EPICS_AND_SPRINTS.md`.

Read:
- PM outcome
- engineering outcome
- technical deliverables
- exit criteria

This tells us what the sprint is trying to achieve.

### Step 2: Read the Matching Stories
Open `PM_USER_STORIES.md`.

Find the stories that belong to that sprint.

Read:
- story description
- acceptance criteria

This tells us what specific functionality must exist.

### Step 3: Walk Through the Scenario
Before we jump into code, we talk through:
- who is doing the action
- what they are trying to achieve
- what page or API flow is involved
- what could go wrong
- what outcome the user expects

This matters because the architecture should respond to the scenario, not come before it.

### Step 4: Let Engineering Respond
After the PM need is clear, we open `ENGINEERING_ROADMAP.md` and decide:
- what should be built first
- what can stay simple
- what does not need extra infrastructure yet
- what technical risks matter right now

This is where I help as the senior engineer.

### Step 5: Build the Simplest Good Version
We implement the smallest version that satisfies the acceptance criteria clearly and cleanly.

This is important.
We do not jump to advanced architecture before the feature works.

### Step 6: Ask Engineering Questions
Once the feature is working, we ask:
- is this flow too slow?
- is this logic too coupled?
- is this work happening synchronously when it should be async?
- is there a repeated concern now?
- do we now need a new tool?

This is when I help as the senior engineer.

### Step 7: Decide Whether To Add Infrastructure
If the answer to those questions is yes, then we check:
- `ENGINEERING_ROADMAP.md`
- `DECISION_FRAMEWORK.md`

This tells us whether the project has earned the next piece of architecture.

### Step 8: Verify the Sprint Exit Criteria
Go back to `EPICS_AND_SPRINTS.md`.

Check whether the sprint exit criteria are satisfied.

If yes, we move on.
If not, we finish the sprint properly before expanding scope.

## How We Will Work Together

### Your Role
Your role is to:
- understand the product
- understand the current sprint goal
- ask questions when something feels unclear
- think through the feature and user value with me
- learn the concepts as we go

You do not need to know the right architecture decision in advance.

### My Role as Senior Engineer
My role is to:
- take the PM need and translate it into engineering steps
- talk through the scenario with you before deciding architecture
- decide when the current design is enough
- identify when a new technology is justified
- explain tradeoffs clearly
- prevent premature complexity
- write and shape the code with you
- keep the project interview-worthy

### Our Shared Role
Together we:
- choose the sprint
- define the feature clearly
- walk through the user and system scenario
- choose the implementation approach
- implement it
- decide if the system has earned more complexity
- document the reasoning

## When To Add Specific Technologies

### Add PostgreSQL At The Start
Why:
- users, bookings, profiles, posts, and moderation data are relational
- transactions and consistency matter

Use when:
- starting the project

### Add RabbitMQ After Community + Moderation Exists
Why:
- moderation and notifications become background jobs
- user requests should not wait for slow AI or delivery work

Use when:
- comments and moderation are working
- synchronous work starts becoming too slow or operationally awkward

### Add Redis After We Have Proven Need
Why:
- Redis is useful for caching, rate limiting, and short-lived fast-access data
- it should solve a real hot path or abuse problem

Use when:
- certain reads are repeated often
- rate limiting is needed
- the app needs fast ephemeral storage

Do not add when:
- the app is still simple and Postgres is enough

### Add Rate Limiting When Abuse Risk Exists
Why:
- protect login
- protect signup
- protect comment creation
- reduce spam and brute-force abuse

Use when:
- public endpoints are exposed
- spam or abuse becomes realistic

### Add API Gateway After Boundaries Are Real
Why:
- centralizes auth, routing, and rate limiting
- makes sense when multiple services or clear service boundaries exist

Use when:
- service extraction has started or is very close
- repeated cross-cutting concerns are showing up

Do not add when:
- everything is still one backend application

### Add Kafka After Events Have Multiple Consumers
Why:
- Kafka is for event streaming, analytics, and multi-consumer platform events

Use when:
- several downstream systems care about the same event
- event-driven expansion becomes real

Do not add when:
- we just need background job execution

## The Recommended Build Order

### Phase 1
- choose stack
- scaffold repo
- set up database
- build auth and roles

### Phase 2
- build student profiles
- build counselor profiles
- build matching

### Phase 3
- build availability and booking

### Phase 4
- build posts
- build comments
- build replies

### Phase 5
- build moderation rules
- add AI moderation
- build admin moderation dashboard

### Phase 6
- move moderation and notifications to RabbitMQ
- add retry logic
- add notification flow

### Phase 7
- add Docker
- add Compose
- add CI/CD
- add health checks
- add structured logging

### Phase 8
- load test critical flows
- identify bottlenecks
- add Redis if justified
- add rate limiting if justified

### Phase 9
- add API Gateway
- extract service boundaries
- add Kafka where event streaming is now justified

## The Questions To Ask At The End Of Every Sprint
- What did we build?
- What pain appeared?
- What is now too slow?
- What is now too coupled?
- What is now too repetitive?
- What can wait?
- What architecture change is now earned?

These questions are what turn implementation into engineering judgment.

## What To Do If You Feel Lost
If you feel lost, do only this:

1. Open `EPICS_AND_SPRINTS.md`
2. Ask: “What sprint are we in?”
3. Open `PM_USER_STORIES.md`
4. Ask: “What stories must be finished?”
5. Ask: “What is the user scenario here?”
6. Open `ENGINEERING_ROADMAP.md`
7. Ask me: “What is the simplest good engineering approach here?”
8. Ask me: “Do we need new architecture yet?”

That is enough.

## What We Would Start With Right Now
If we start the project now, the first action is:

### Sprint 1
- choose the stack
- scaffold frontend
- scaffold backend
- set up PostgreSQL
- build auth
- build roles
- build protected routes

This is the correct first step.

Not Kafka.
Not API Gateway.
Not Redis.
Not microservices first.

We earn those later.

## Final Reminder
You are not expected to know the right engineering decision before starting.

You are expected to:
- follow the sprint
- build the current feature
- notice the new problem
- discuss the tradeoff
- evolve the system step by step

That is how you learn to think like a strong engineer.
