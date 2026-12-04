# GA4 and Looker Studio Setup Guide

This portfolio currently uses simulated data. No GA4 property or live dashboard is connected.

## Connect real website data
1. Sign in to Google Analytics and create a GA4 property for the actual website.
2. Create a Web data stream and enter the website URL.
3. Copy the Measurement ID (G-XXXXXXXXXX).
4. Install the Google tag directly or through Google Tag Manager.
5. Verify activity in Realtime and DebugView.
6. Define and test events such as `sign_up`, `generate_lead`, and `purchase` only when they correspond to real user actions.
7. Add consistent UTM parameters to campaign links.
8. Validate purchases and revenue against the billing/backend system.

## Build a Looker Studio report
1. Create a report in Looker Studio.
2. Add the Google Analytics connector and select the correct GA4 property.
3. Add scorecards for users, sessions, key events and revenue where available.
4. Add date and channel filters.
5. Add a table by source/medium and campaign.
6. Check sharing permissions before publishing.

## Data quality
Check duplicate events, internal traffic, currency, timezone, consent requirements, attribution settings and missing data. Do not treat estimated or modeled values as exact.

The included HTML dashboard is a local sample-data dashboard, not a live GA4 or Looker Studio report.
