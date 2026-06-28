# Test Strategy

## Objective

As the QA engineer for Product Hunt, my goal is to protect the most important user journeys and provide fast, useful feedback to the team. I used a risk-based approach covering exploratory testing, API validation, and focused automation for stable regression scenarios.

## What Matters Most

The highest priority areas are the flows that directly affect product discovery, engagement, and user trust:

* **Homepage and product listings** — users should be able to discover newly launched products.
* **Search and navigation** — users should be able to find products easily.
* **Product detail pages** — product information, comments, reviews, upvotes, and team details should be visible and accurate.
* **Authentication and engagement actions** — actions like upvote and comment should behave correctly for logged-in and logged-out users.
* **Launch flow** — makers should be able to launch, schedule, and reschedule products clearly.
* **GraphQL API** — API responses should return expected data structure, handle errors safely, and not expose sensitive information.
* **Security basics** — session cookies, CSRF handling, authorization checks, and production bot protection should be reviewed.

## Approach

I started with exploratory testing to understand the product and identify risks from a real user’s perspective. I then documented functional bugs, usability observations, API/security observations, and selected high-value scenarios for automation.

For automation, I used Playwright with TypeScript for E2E tests and Bun with TypeScript for GraphQL API tests. E2E tests focus on stable smoke/regression flows such as homepage, search, navigation, product discovery, and sign-in entry points. API tests validate response structure, required fields, invalid input handling, sensitive data exposure, and response time.

## Key Risks

The main quality risks are broken product discovery, incorrect product data, unclear authentication behavior, delayed UI updates, failed launch/search indexing, unstable live-site automation, and API responses returning incorrect or sensitive data.

## Release Readiness

A release is ready when critical user journeys pass, no Critical or High severity defects remain open, API tests pass, authentication behavior is correct, and the smoke/regression suite runs successfully in CI or an approved test environment.
