# StudyPilot AI — Digital Growth Campaign & KPI Analytics

**Datheon AI Marketing & Growth Hacking Internship · Task 4**  
**Reporting window:** September–November 2026 · **Currency:** USD

> **DATA STATUS: SIMULATED PORTFOLIO DATA.** StudyPilot AI is a fictional concept. No real campaign was launched, no real traffic/spend/customer/revenue data was collected, and no GA4 property or live Looker Studio report is connected.

## 1. Executive summary
This capstone demonstrates how a growth marketer organizes acquisition data, calculates funnel performance, estimates unit economics and prioritizes experiments. The illustrative dataset contains 297,200 impressions, 12,529 sessions, 2,662 leads and 611 new customers. Illustrative spend is $5,081, attributed revenue is $7,332, blended CAC is $8.32, and ROAS is 1.44x.

## 2. Objective and funnel
**Objective:** demonstrate a measurable acquisition framework for a fictional AI study-planning product.  
**Funnel:** impressions → clicks → sessions → leads → new customers.

## 3. KPI scorecard
| KPI | Illustrative result |
|---|---:|
| Impressions | 297,200 |
| Clicks | 15,932 |
| CTR | 5.36% |
| Sessions | 12,529 |
| Leads | 2,662 |
| Session-to-lead rate | 21.25% |
| New customers | 611 |
| Lead-to-customer rate | 22.95% |
| Spend | $5,081.00 |
| Blended CAC | $8.32 |
| Attributed revenue | $7,332.00 |
| ROAS | 1.44x |

**Formulas:** CTR = clicks ÷ impressions; session-to-lead = leads ÷ sessions; lead-to-customer = customers ÷ leads; CAC = spend ÷ customers; ROAS = attributed revenue ÷ spend.

## 4. Channel analysis
- **Email:** 2,052 sessions, 616 leads, 185 customers; CAC $1.54; ROAS 7.79x.
- **Organic Search:** 2,560 sessions, 640 leads, 128 customers; CAC $0.00; ROAS N/A.
- **Paid Search:** 3,240 sessions, 648 leads, 162 customers; CAC $15.00; ROAS 0.80x.
- **Referral:** 1,107 sessions, 221 leads, 55 customers; CAC $5.93; ROAS 2.02x.
- **Social Media:** 3,570 sessions, 537 leads, 81 customers; CAC $25.19; ROAS 0.48x.

Email has the strongest illustrative efficiency among channels with spend. Paid search supplies meaningful paid volume. Organic search has no direct media spend in this sample, so its CAC/ROAS is not comparable; SEO/content costs are excluded. These are directional observations from simulated data, not proven causal results.

## 5. Unit economics
- Blended CAC = $5,081.00 ÷ 611 = **$8.32**.
- Monthly ARPU assumption = **$12.00**.
- Gross margin assumption = **80%**.
- Monthly churn assumption = **8%**.
- Estimated LTV = ARPU × gross margin ÷ monthly churn = **$120.00**.
- Estimated LTV:CAC = **14.43x**.

ARPU, margin and churn are planning assumptions, not observed data. Replace them with actual billing and cohort-retention data.

## 6. Growth playbook
1. Test a benefit-led landing-page headline against a feature-led headline; measure session-to-lead rate.
2. Separate high-intent paid-search keywords from broad research terms; measure qualified lead rate and CAC.
3. Build SEO content clusters around specific student problems; measure organic sessions and assisted signups.
4. Test onboarding emails and a first-session checklist; measure activation and week-one retention.
5. Introduce referral prompts after meaningful product milestones; measure referred activated users.

Change one major variable at a time and define audience, duration and success criteria before each test.

## 7. 30/60/90-day roadmap
| Period | Actions | Success measure |
|---|---|---|
| Days 1–30 | Implement and validate GA4, events, UTMs and baseline tracking | Reliable measurement baseline |
| Days 31–60 | Run landing-page and paid-search tests | Qualified lead rate and measured CAC |
| Days 61–90 | Expand validated content/creative; test retention and referrals | Cohort retention and sustainable unit economics |

## 8. Limitations and next steps
This is a simulated portfolio exercise. The included HTML dashboard is a local demonstration built from sample CSV data, not a live GA4 or Looker Studio report. Replace the dataset with verified analytics, CRM and billing data before making operational decisions.

## 9. Files
- `01_Campaign_Performance_Dataset.csv`
- `02_Channel_KPI_Summary.csv`
- `03_Unit_Economics_and_Assumptions.csv`
- `04_Interactive_KPI_Dashboard.html`
- `05_GA4_and_Looker_Studio_Setup_Guide.md`
- `06_Task_4_Executive_Report.pdf`
- `07_Task_4_Editable_Report.docx`
- `08_Task_4_Executive_Deck.pptx`
- `assets/` supporting charts
