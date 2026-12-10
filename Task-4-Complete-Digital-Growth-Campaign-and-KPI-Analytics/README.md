# Task 4 — Complete Digital Growth Campaign & KPI Analytics

**StudyPilot AI** · Datheon AI Marketing & Growth Hacking internship · Naqash Naveed

> **Data integrity:** The earlier Tasks 1 and 2 establish a fictional product and unlaunched creative concepts. No real GA4 property, ad campaign, billing ledger or Task 3 deliverable was provided. All performance values and costs in this capstone are explicitly simulated; no observed results are claimed.

## Deliverables
- [Executive presentation and interactive KPI dashboard](index.html) — 12-slide browser deck, keyboard navigation, channel filter, CAC/LTV sensitivity, CSV export and print support.
- [Illustrative campaign dataset](campaign_data.csv) — five mutually exclusive acquisition groups.
- [Campaign report and measurement methodology](campaign_report.md) — calculations, strategy, instrumentation, nurture, experiments, roadmap and limitations.
- [PowerPoint build source](build_deck.cjs) + [slide content](slides.json) — generate an editable PPTX with Node.js and PptxGenJS.

## Open the dashboard
GitHub's file viewer displays HTML source rather than running it. Download `index.html` and open it directly in any modern browser (no dependencies or server); select **KPI dashboard**. Use the arrow keys or Previous/Next for the executive deck. Choose **Print deck** to save a slide-by-slide PDF.

### Optional live web link
GitHub Pages was not enabled when this submission was created. The repository owner can enable Pages from Settings → Pages → Deploy from a branch → main / root. After GitHub confirms deployment, navigate to the Task 4 folder's `index.html#dashboard` on the Pages site. The page is an interactive **sample dashboard**, not a live GA4 or Looker Studio connection. No fabricated live URL is presented.

### Generate editable PowerPoint
From this Task 4 folder: `npm install --no-save --package-lock=false pptxgenjs` then `node build_deck.cjs`. This creates `Task-4-Executive-Growth-Review.pptx` locally. The HTML deck is also a complete presentation in its own right.

## Sample scorecard
| Metric | Value |
|---|---:|
| Sessions | 10,000 |
| Distinct users | 7,200 |
| Engaged sessions | 6,210 |
| Engagement rate | 62.1% |
| Leads / sessions | 8.0% |
| Signups / sessions | 4.6% |
| New paid customers / sessions | 1.0% |
| Blended acquisition cost | PKR 75,000 |
| CAC | PKR 750 |
| Gross-profit LTV (assumed) | PKR 2,250 |
| LTV/CAC (assumed) | 3.0× |

## Context
[Task 1 — Audience and growth funnel](../Task-1-Audience-Research-and-Growth-Funnel/) · [Task 2 — Ad creative and copy](../Task-2-Multi-Variant-AI-Ad-Creative-and-Copy/).

### Measurement consistency and validation
Activation follows Task 1: a course and dated task are added, and a first weekly plan is created within 24 hours of signup. All 286 activated users are illustrative. Actual Week-1 retention, referral-event rates and churn must be measured before making performance claims. The PowerPoint builder reads the CSV; the offline dashboard embeds a copy of the same data. Run `node validate.cjs` after edits to check consistency. If replacing the dataset, update the embedded dashboard data, slide figures and narrative together; the supplied deck is a fixed case-study snapshot.
