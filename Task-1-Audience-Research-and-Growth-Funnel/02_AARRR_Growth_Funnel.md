# 02 — AARRR Growth Funnel Architecture

## Funnel objective
Move a relevant university student from first discovering StudyPilot AI to experiencing planning value, returning to use it, recommending it and (where appropriate) purchasing premium features.

The funnel is a proposed measurement model. No live product analytics exist yet.

## AARRR map

| Stage | User question | Desired action | Example touchpoints | North-star event | Core KPI |
|---|---|---|---|---|---|
| Acquisition | “Is this useful to someone like me?” | Visit landing page or app | Short-form demo, campus societies, student creators, SEO | `landing_page_view` | Qualified visits; visitor-to-sign-up rate |
| Activation | “Can this help me plan my real week?” | Add a course/task and generate a first plan | Simple onboarding, sample plan, guided setup | `first_plan_created` | Activation rate; time to first plan |
| Retention | “Does this keep helping me?” | Return and complete/revise study sessions | Weekly review, opt-in reminders, progress view | `weekly_plan_reviewed` or `study_session_completed` | Week-1 and week-4 retention |
| Referral | “Would a classmate benefit?” | Share a useful template or invite a peer | Shareable study checklist, referral link | `referral_shared` | Invite rate; referred activation rate |
| Revenue | “Is premium worth paying for?” | Start paid plan after experiencing value | Transparent feature comparison, upgrade prompt | `subscription_started` | Free-to-paid conversion; revenue per payer |

## Stage-by-stage strategy

### 1. Acquisition
**Audience:** Undergraduate students who already use digital tools to coordinate coursework.

**Channel tests:**
- Instagram Reels/TikTok: 15–30 second demonstrations of “messy deadlines → clear weekly plan”.
- University societies and class representatives: offer a free exam-week planning template.
- Student communities: share useful planning resources only where promotion is allowed; avoid spam.
- Search content: practical guides such as “How to plan a university exam week”.

**Creative angle:** Show the problem and product workflow. Avoid generic “be successful” claims.

**Measurement:** UTM-tag every campaign link; track landing page visits, source/medium and sign-up.

### 2. Activation
**First-value path:**
1. Choose courses or add one course.
2. Add at least one real task and due date.
3. Enter available study time.
4. Generate a weekly plan.
5. Edit or accept one suggested session.

**Activation definition:** A new account is activated when it adds at least one course, adds at least one dated task and creates its first weekly plan within 24 hours of sign-up.

**Reduce friction:** Offer a sample plan, keep the first setup short, explain why each piece of information is needed, and allow editing before saving.

### 3. Retention
**Habit loop:** Plan → study session → mark progress → review next step.

**Tactics:**
- Weekly planning check-in, opt-in only.
- Progress summary based on completed sessions, not grades.
- Easy rescheduling after a missed session.
- Quiet hours and notification frequency controls.
- Helpful templates for exam weeks and assignment-heavy weeks.

**Retention definition:** A user is retained in a given week if they complete at least one study session or review/update their weekly plan in that week. Report week-1 and week-4 cohorts separately.

### 4. Referral
**Referral value:** Give students something genuinely useful to share, such as a blank exam-week planner or group-project task template.

**Tactics:**
- Shareable, privacy-safe weekly checklist.
- Invite link with clear terms.
- Optional campus ambassador pilot after product usefulness is established.

**Guardrail:** Do not expose a student's courses, deadlines or personal schedule in a shared link.

### 5. Revenue
**Freemium principle:** The free tier must deliver real value. Ask users to pay only for clearly explained additional convenience or capability.

**Possible premium features to validate:** Multiple saved planning templates, advanced analytics, additional AI task breakdowns, calendar integrations. Do not lock basic planning behind payment before value is demonstrated.

**Revenue event:** `subscription_started` only after payment confirmation. Track cancellations and refunds as well.

## Event taxonomy (proposed)
| Event name | Trigger | Useful properties |
|---|---|---|
| `landing_page_view` | Landing page loads | `utm_source`, `utm_campaign`, device |
| `signup_completed` | Account created | acquisition source |
| `course_added` | User adds a course | course count (avoid storing unnecessary sensitive details) |
| `task_added` | User adds a task with due date | task category, days until due |
| `first_plan_created` | First weekly plan generated | time-to-value, task count |
| `plan_edited` | User changes suggested plan | edit type |
| `study_session_completed` | User marks session complete | planned duration, actual duration if volunteered |
| `weekly_plan_reviewed` | User reviews/updates weekly plan | week number |
| `referral_shared` | User shares invite/template | share channel |
| `subscription_started` | Payment confirmed | plan, billing period, currency |
| `subscription_cancelled` | Subscription ends/cancels | reason if voluntarily supplied |

Use privacy-conscious analytics. Do not send assignment text, personal notes, or identifiable course details to analytics by default.

## KPI definitions
- Visitor-to-sign-up rate = completed sign-ups ÷ unique landing-page visitors.
- Activation rate = new users meeting activation definition ÷ new sign-ups.
- Time to first value = time from sign-up to first plan creation.
- Week-N retention = activated users who perform a defined core action in week N ÷ activated users in the cohort.
- Referral rate = users sharing an invite ÷ active users.
- Free-to-paid conversion = new paid subscribers ÷ eligible free users in the defined cohort.

Always state the cohort, time window and denominator. Avoid mixing total clicks with unique users.

## Dashboard layout
1. Acquisition: sessions, unique visitors, source/medium, sign-up rate.
2. Activation: sign-ups, activated users, activation rate, median time to first plan.
3. Retention: week-1 and week-4 retention by signup cohort.
4. Referral: share rate and referred-user activation.
5. Revenue: paid starts, conversion, cancellations and net revenue.

## First 30-day rollout (proposed)
- Week 1: 8–12 discovery interviews; refine message and persona assumptions.
- Week 2: Landing-page smoke test and first acquisition creative.
- Week 3: Usability test onboarding with 5–8 students; improve first-plan flow.
- Week 4: Small retention and referral tests with consenting early users.

The rollout is a proposed plan, not evidence that the activities have happened.
