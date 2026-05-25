# Architecture

## High-Level Components
- API Gateway
- Auth Service
- User Service
- Matching Service
- Booking Service
- Comment Service
- Moderation Service
- Notification Service
- Admin Service
- Analytics Service

## Infrastructure Components
- PostgreSQL for transactional data
- Redis for caching, sessions, and rate limiting support
- RabbitMQ for async task processing
- Kafka for event streaming and analytics
- Object storage for files and media

## Example Comment Moderation Flow
1. User submits a comment through the API Gateway.
2. Comment Service stores the comment with `PENDING` status.
3. A moderation job is published to RabbitMQ.
4. Moderation Service performs rule-based and AI checks.
5. Decision is returned as `APPROVED`, `REJECTED`, `NEEDS_EDIT`, or `ESCALATED`.
6. Notification Service informs the user if needed.
7. Admin Service receives escalated cases.
8. Analytics Service consumes moderation events from Kafka.

## Why This Architecture
- Microservices teach service boundaries and ownership
- RabbitMQ teaches worker queues, retries, and dead-letter queues
- Kafka teaches event-driven architecture and analytics pipelines
- API Gateway teaches centralized routing, auth checks, and rate limiting
- Observability teaches how to debug distributed systems
