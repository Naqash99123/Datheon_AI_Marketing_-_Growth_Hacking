# StudyPilot AI — Executive campaign report

## 1. Scope and strategy
A fictional 28-day pilot for Pakistani university students; the Task 1 positioning is a freemium AI-assisted weekly planner, and Task 2 contains ten unpublished creative mockups. Objective: acquire qualified users, activate them by first plan creation, convert appropriate users to optional premium, and measure retention. These data are constructed for portfolio demonstration only. No dates, observed revenue, ad delivery or GA4 integration are asserted. Task 3 is absent; the nurture sequence below is proposed, not historical.

Target audience: students with competing deadlines; message: turn academic tasks into a clear plan. Proposed landing page: clear product benefits, planner lead magnet, opt-in form, mobile signup, consent and honest feature claims. Test Meta Ad 01 (benefit) against Ad 02 (pain point); paid search for study planner intent; organic educational content; campus ambassadors/referrals. Email is a nurture touchpoint, not separately credited as a new acquisition channel.

## 2. Data and KPI reconciliation
All counts are synthetic. Each user belongs to one first-acquisition group; sessions and engaged sessions are assigned to that group, not the session's last-click source. Downstream funnel counts are unique users from the previous stage; assume leads precede signups and activation precedes payment. To match Task 1, activation requires adding a course, adding a dated task and creating the first weekly plan within 24 hours of signup. The 286 synthetic activated users meet that assumed definition. Retention and referral-event counts were not supplied; the acquisition-channel label Campus/referral is not an observed referral rate. The 28-day example counts conversions in the window and does not establish matured cohort retention. For an actual campaign follow each acquisition cohort for the same conversion window and exclude incomplete cohorts. Campus/referral and direct/other are custom groupings, not claimed as exact GA4 default channel names.

| Channel | Sessions | Users | Engaged sessions | Leads | Signups | Activated | New paid | Cost PKR | CAC PKR |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Paid social (Meta) | 4,000 | 2,900 | 2,300 | 280 | 140 | 84 | 28 | 32,000 | 1,143 |
| Paid search | 2,000 | 1,500 | 1,300 | 180 | 100 | 65 | 25 | 21,000 | 840 |
| Organic search | 1,800 | 1,300 | 1,170 | 126 | 81 | 49 | 16 | 9,000 | 563 |
| Campus / referral | 1,400 | 1,000 | 1,000 | 140 | 98 | 63 | 21 | 7,000 | 333 |
| Direct / other | 800 | 500 | 440 | 74 | 41 | 25 | 10 | 6,000 | 600 |
| **Total** | **10,000** | **7,200** | **6,210** | **800** | **460** | **286** | **100** | **75,000** | **750** |

- Engagement rate = 6,210 / 10,000 = 62.1%; bounce rate = 37.9%. GA4 engagement is based on duration, key events or multiple page/screen views [1].
- Lead yield = 800 / 10,000 = 8.0%; signup yield = 460 / 10,000 = 4.6%; paid yield = 100 / 10,000 = 1.0%. These are distinct-user counts divided by sessions, descriptive ratios rather than GA4 session key-event rates.
- User-to-lead = 800 / 7,200 = 11.11%; lead-to-signup = 460 / 800 = 57.50%; signup-to-activation = 286 / 460 = 62.17%; activation-to-paid = 100 / 286 = 34.97%; user-to-paid = 100 / 7,200 = 1.39%.
- Cost per lead = 75,000 / 800 = PKR 93.75. Blended CAC = total acquisition expense / new paid customers = 75,000 / 100 = PKR 750. Paid-channel CAC = (32,000 + 21,000) / (28 + 25) = PKR 1,000. Channel CAC is cost divided by channel's new paid customers; rounded presentation values are not used for blended calculations. Costs include assumed media and channel-attributable acquisition work, not a fully loaded audited CAC; include salaries, tools and shared costs with a documented allocation in real reporting.
- Meta supplies 40% of sessions but costs approximately PKR 1,143 per paid user. Campus/referral CAC is PKR 333 with only 21 assumed customers; organic search CAC is PKR 563; paid search is PKR 840. No statistical inference is justified from invented counts.

## 3. Unit economics and sensitivity
Assume monthly premium ARPU PKR 300, gross margin 75%, constant paid monthly churn 10%. Monthly contribution = 300 × 0.75 = PKR 225. Simplified gross-profit LTV = contribution / churn = PKR 2,250; LTV/CAC = 2,250 / 750 = 3.0×; simple payback = 750 / 225 = 3.33 months. This assumes stable contribution and geometric churn, excludes discounting, taxes, refunds, and changing margins; it is not observed LTV or profit.

| Monthly churn | Estimated LTV PKR | LTV/CAC | CAC ceiling for 3× |
|---|---:|---:|---:|
| 7.5% | 3,000 | 4.0× | 1,000 |
| 10% | 2,250 | 3.0× | 750 |
| 15% | 1,500 | 2.0× | 500 |

3× and PKR 750 are proposed internal pilot gates, not universal standards. Real retention and contribution must be estimated from billing cohorts; no ROAS or revenue result is reported without actual revenue. Collect subscription starts, cancellations, refunds, recurring revenue and variable service costs.

## 4. GA4 implementation and live dashboard migration
1. Create a real property/data stream for the product once authorized. Deploy GA4 tag via the approved implementation. Apply consent and never send personally identifying data.
2. Use consistent campaign UTMs: utm_source=meta, utm_medium=paid_social, utm_campaign=studypilot_pilot, utm_content=ad01_benefit (example). Use platform auto-tagging where applicable; avoid UTMs on internal links.
3. Capture recommended `generate_lead`, `sign_up`, and `purchase` [3], and custom `first_plan_created` with non-PII plan metadata. Define activation as adding a course and dated task and creating a first weekly plan within 24 hours of signup. Mark business events as key events. Purchase includes unique transaction_id, value, currency=PKR. Use product/backend records for first paid customer and subscription churn, not event counts alone. Dedupe unique users, retries and purchases; exclude test/internal traffic.
4. Verify with DebugView and a test transaction; reconcile GA4 to backend, document consent loss, attribution, timezone, conversion lag and discrepancy thresholds. Compare first-user acquisition dimension [2] for cohort metrics; do not blend session and user scopes casually.
5. Export approved cohort data by first-user channel, join actual costs and customer ledger at matching grain, validate sums and publish a Looker Studio report (or update the included dashboard). Suggested pages: scorecard, channel CAC, user funnel, cohort retention, experiment tracker. Share read-only links only after permission and data QA. This repository contains no live GA4 credentials or fabricated live report link.

## 5. Proposed email nurture
Deliver the weekly study planner on day 0 with clear opt-in; day 2: deadline-to-plan tutorial; day 4: finish first plan; day 7: checklist and progress prompt; day 12: optional premium value. Each message has one CTA, mobile-friendly copy, unsubscribe, suppression on opt-out, and exit upon purchase. Measure confirmed opt-in, unique click rate, signup, 24-hour activation, paid conversion and opt-out; do not infer open-rate accuracy.

## 6. Optimization experiments
| Priority | Hypothesis and treatment | Primary decision metric | Guardrail / criterion |
|---|---|---|---|
| P1 | Reduce onboarding to first weekly plan; randomized current vs simplified | 24-hour activation per signup | +10 percentage points; no material increase in setup errors |
| P2 | Compare Task 2 Ad 01 vs Ad 02 with same audience, offer, placement and budget | CAC for new paid customers | CAC ≤ PKR 750, no lower activation quality |
| P3 | Campus ambassador pilot vs matched campus holdout | Incremental paid customers and incremental CAC | CAC ≤ PKR 500; no spam or incentive abuse |

Pre-register outcome, baseline, MDE, power/sample size and assignment; run at least two full weeks and allow conversion lag. Do not stop early on favorable results. Report sample size, uncertainty, cost allocation and guardrails. If sample size is insufficient, label results inconclusive. Only increase budget gradually after genuine evidence and stable retention.

## 7. 30/60/90-day roadmap
- 1–30: analytics owner validates tracking, consent and cost joins; growth interviews students and launches small pilot only after verification.
- 31–60: growth/product run P1/P2/P3, review weekly and reconcile acquisition costs and billing. Iterate lead magnet and onboarding.
- 61–90: growth lead reviews mature paid cohorts, churn, CAC, activation, LTV/CAC and payback; scale winners gradually if CAC ≤ PKR 750, 24-hour activation ≥70%, modeled LTV/CAC ≥3× supported by measured retention and guardrails pass; otherwise iterate or stop.

## 8. References
[1] Google Analytics Help, engagement and bounce rate: https://support.google.com/analytics/answer/12195621
[2] Google Analytics Help, user acquisition report: https://support.google.com/analytics/answer/12922540
[3] Google Analytics Help, recommended events: https://support.google.com/analytics/answer/9267735
Internal portfolio references: Task 1 README and Task 2 campaign strategy/copy bank. No external benchmark was used to manufacture the simulated values.

### Connection to AARRR
The simulated dataset measures acquisition, activation, and revenue conversion. For retention, measure Week-1 core-action retention among matured activation cohorts. For referral, capture a distinct `referral_sent` / `referral_signup` event and report unique referring users divided by eligible active users. No actual retention, referral-rate, or observed churn data are available; the LTV inputs are scenario assumptions.
