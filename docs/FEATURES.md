# Safe Mind Features

## Product Focus
Safe Mind is a mental-health support platform for international students. The first version should feel strong, useful, and realistic without trying to build every possible idea at once.

## One-Week Build Goal
Build a polished `v1` that proves the core idea and gives us a strong base for future microservices, AI workflows, and DevOps work.

## V1 Features

### 1. Authentication and Roles
- Sign up and log in with email and password
- Role-based access for `student`, `counselor`, and `admin`
- Protected routes and session handling

Why it matters:
This gives us the foundation for personalized flows, secure access, and future service boundaries around identity.

### 2. Student Profiles
- Create and update student profile
- Store language, country of origin, timezone, school, and support preferences
- Let students describe what kind of support they want

Why it matters:
This powers matching, personalization, and better support recommendations.

### 3. Counselor Profiles
- Create counselor profile with languages spoken, specialties, availability, and region familiarity
- Show profile cards with summary, experience, and support areas

Why it matters:
This gives Safe Mind a strong domain-specific feature instead of looking like a generic booking app.

### 4. Matching Engine
- Match students with counselors based on language, timezone overlap, concern category, and cultural familiarity
- Show a ranked list of recommended counselors

Why it matters:
This becomes one of the most interesting parts of the product and a great talking point in interviews.

### 5. Booking and Scheduling
- View counselor availability
- Book a session
- Cancel or reschedule a session
- Show upcoming and past appointments

Why it matters:
This is a core product loop and helps us design transactional logic cleanly.

### 6. Community Posts
- Students can create support posts
- Users can browse posts by category
- Users can open a post and read discussion

Why it matters:
This creates the space where comments and moderation become meaningful.

### 7. Comment Service
- Users can add comments to posts
- Users can reply to comments
- Comments can have statuses like `PENDING`, `APPROVED`, or `REJECTED`

Why it matters:
This feature is a perfect entry point into async processing, moderation pipelines, and event-driven design.

### 8. AI-Assisted Comment Moderation
- Detect harmful, abusive, unsafe, or spammy comments
- Warn users before posting harmful content
- Suggest safer rewrites for problematic comments
- Escalate serious cases for admin review

Why it matters:
This is one of the most unique and advanced features in the project.

### 9. Notifications
- Notify users about bookings
- Notify users when comments are approved, rejected, or escalated
- Remind users about upcoming sessions

Why it matters:
This introduces async jobs and background processing naturally.

### 10. Admin Moderation Dashboard
- View flagged comments
- Approve, reject, or escalate content
- See moderation reasons and AI decisions

Why it matters:
This makes the moderation pipeline complete and operationally believable.

## V1 Nice-to-Haves
- In-app dashboard for students
- Basic search for counselors
- Simple analytics cards for admins
- Comment reporting by users

## V2 Features
- Real-time chat between students and counselors
- Anonymous peer support rooms
- Mood check-ins and emotional trend tracking
- Crisis detection workflows
- Personalized mental-health resource recommendations
- University partner dashboard
- Multilingual support and moderation

## Advanced Technical Features
- API Gateway
- RabbitMQ for moderation and notification jobs
- Kafka for event streaming and analytics
- Redis for caching and rate limiting
- Structured audit logs
- Distributed tracing
- Role-based access control
- Dead-letter queues
- Retry handling and idempotency

## Scope Guardrails
To keep the one-week build realistic, `v1` should focus on:
- authentication
- profiles
- matching
- booking
- posts
- comments
- AI moderation
- admin review
- notifications

Everything else can be layered in after the base system works well.
