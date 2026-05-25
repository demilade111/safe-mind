# Safe Mind User Stories

## Student User Stories

### Account and Onboarding
- As a student, I want to sign up securely so that I can access support features.
- As a student, I want to log in and stay authenticated so that I do not need to re-enter my credentials constantly.
- As a student, I want to create my profile with language, timezone, school, and support preferences so that I can get relevant recommendations.

### Counselor Discovery
- As a student, I want to browse counselor profiles so that I can find someone I feel comfortable speaking with.
- As a student, I want to see counselors who match my language and cultural background needs so that support feels more relatable.
- As a student, I want to view counselor specialties and availability so that I can choose the best option for my situation.

### Booking
- As a student, I want to book a session with a counselor so that I can receive support.
- As a student, I want to reschedule or cancel a booking so that I can manage changes in my schedule.
- As a student, I want to see upcoming appointments so that I do not miss sessions.

### Community and Comments
- As a student, I want to create a support post so that I can share what I am going through.
- As a student, I want to read posts from others so that I feel less alone.
- As a student, I want to comment on a post so that I can support others or ask follow-up questions.
- As a student, I want to reply to comments so that discussions can continue clearly.

### Moderation Experience
- As a student, I want the app to warn me if my comment may be harmful so that I can rephrase it before posting.
- As a student, I want harmful comments from others to be reviewed so that the community feels safer.
- As a student, I want to know if my comment was rejected or flagged so that I understand what happened.

### Notifications
- As a student, I want booking reminders so that I do not forget important sessions.
- As a student, I want moderation result notifications so that I know whether my comment is visible.

## Counselor User Stories

### Profile and Availability
- As a counselor, I want to create a professional profile so that students can understand who I am and how I can help.
- As a counselor, I want to list my specialties, languages, and availability so that I can be matched appropriately.

### Bookings
- As a counselor, I want to view my upcoming sessions so that I can plan my schedule.
- As a counselor, I want to accept or manage appointments so that I can stay organized.

### Community Participation
- As a counselor, I want to participate in discussions when appropriate so that I can guide conversations constructively.

## Admin User Stories

### Moderation
- As an admin, I want to see a queue of flagged comments so that I can review unsafe content efficiently.
- As an admin, I want to approve, reject, or escalate comments so that moderation decisions are controlled and auditable.
- As an admin, I want to see why a comment was flagged so that I can make informed decisions.

### Oversight
- As an admin, I want to view moderation activity so that I can monitor platform health.
- As an admin, I want to identify repeated abuse patterns so that I can protect the community proactively.

## System Stories

### AI Moderation
- As the system, I want to analyze comments asynchronously so that users do not wait too long for a response.
- As the system, I want to detect harmful or unsafe language so that dangerous content is not automatically published.
- As the system, I want to suggest safer rewrites when possible so that users are encouraged to communicate better.

### Reliability
- As the system, I want to retry failed moderation and notification jobs so that temporary failures do not lose work.
- As the system, I want to log moderation decisions and booking activity so that the platform can be debugged and audited.

## MVP Acceptance Direction
The one-week build should satisfy these core user outcomes:
- students can sign up and create profiles
- students can discover counselors
- students can book sessions
- users can create posts and comments
- comments go through moderation
- admins can review flagged content
- users receive key notifications
