# Safe Mind Project Narrative

## What You Should Be Able To Explain
By the end of this project, you should be able to explain:
- what Safe Mind is
- who it is for
- why the feature set matters
- how the architecture evolved
- why each major technology was introduced
- what tradeoffs were made
- what performance or reliability lessons were learned

## Short Version
Safe Mind is a culturally-aware mental-health support platform for international students. I built it as a full-stack system with structured backend modules, AI-assisted comment moderation, asynchronous job processing, and production-style DevOps practices.

## Medium Version
Safe Mind helps international students find culturally relevant counselors, book support sessions, and participate in safer community discussions. I started with a modular monolith so I could move quickly and keep the core domain simple, then introduced RabbitMQ for background moderation and notifications, Redis for rate limiting and caching where needed, and later an API Gateway and event-driven components as the system boundaries became clearer.

## Deep-Dive Story

### Problem
International students often face culture shock, loneliness, academic pressure, and difficulty finding support that understands their background. I wanted to build a platform that felt more tailored and safer than a generic counseling directory or forum.

### Product Solution
The platform lets students:
- create profiles
- discover counselors
- book support sessions
- join community discussions
- receive safer social interactions through AI-assisted moderation

### Engineering Strategy
I intentionally did not start with microservices. I started with a modular monolith because:
- the domain was still evolving
- I wanted faster iteration
- I wanted simpler debugging
- I wanted to prove the boundaries before splitting services

Once the moderation and notification workflows became more expensive and operationally important, I introduced asynchronous processing with RabbitMQ.

Later, once the system had enough repeated cross-cutting concerns and clearer service boundaries, I introduced supporting platform components like Redis and an API Gateway.

## Technology Explanations

### Why PostgreSQL
I used PostgreSQL because the system is heavily relational. Users, profiles, bookings, posts, comments, and moderation decisions all have clear relationships and transactional needs. Booking logic especially benefits from consistency.

### Why RabbitMQ
I used RabbitMQ for background moderation and notification jobs because those flows are task-oriented. I needed reliable asynchronous processing, retries, and the ability to move slow work off the main request path.

### Why Redis
I added Redis for targeted caching and rate limiting only after the core flows existed. I did not want to add caching before understanding which endpoints were actually hot.

### Why API Gateway
I introduced an API Gateway later in the project once centralizing request routing, auth policies, and rate limiting started to make sense. Adding it too early would have created more architecture than the product needed.

### Why Kafka Later
Kafka is best when events need to be consumed by multiple downstream systems like analytics, notifications, and trust-and-safety tooling. I would add it after the platform has enough event-driven use cases to justify it.

## Tradeoff Examples

### Modular Monolith vs Microservices
I chose a modular monolith first for speed and simplicity, knowing I would trade off independent deployment and scaling early on.

### AI + Rules vs AI Only
I combined rule-based screening and AI moderation because rules are fast and cheap, while AI gives better nuance. AI alone would have been slower, more expensive, and harder to control.

### Postgres vs NoSQL
I chose Postgres because strong relationships and consistency mattered more than schema flexibility.

## Load Testing Story
I load tested critical flows like comment creation and moderation submission to understand how the system behaved under traffic. The goal was not just to generate numbers, but to identify bottlenecks, queue lag, and slow paths that informed the next architecture decisions.

## How To Explain a New Service
When asked why a new service was created, use this format:

1. The pain:
What became slow, messy, or operationally different?

2. The limit:
Why the current design was no longer enough?

3. The options:
What alternatives were possible?

4. The decision:
Why this service extraction made sense?

5. The tradeoff:
What complexity did it add?

## Example Answer
"I extracted moderation into its own service when AI and review workflows started having different scaling and operational needs from the core API. Keeping it inside the main app was simpler at first, but once asynchronous processing, retries, and admin review logic grew, splitting it created a cleaner boundary. The tradeoff was more deployment and observability complexity."

## Drawing and Architecture Explanation Flow
When you explain the system on a whiteboard or in an interview, use this order:

1. User roles
- student
- counselor
- admin

2. Main user journeys
- discover counselor
- book session
- create post
- submit comment

3. Core backend modules
- auth
- users/profiles
- matching
- booking
- posts/comments
- moderation
- notifications

4. Data stores and infra
- PostgreSQL
- RabbitMQ
- Redis
- API Gateway
- Kafka later

5. Cross-cutting concerns
- auth
- rate limiting
- logging
- monitoring
- retries

## Final Goal
The goal is not just to finish Safe Mind.
The goal is to finish it in a way where you can explain:
- what you built
- why you built it that way
- what you would change next
- what tradeoffs you made
