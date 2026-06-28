# Spare QA Engineering Assignment - Product Hunt

## Overview

This repository contains my QA engineering assignment for Product Hunt. I approached the assignment as a QA engineer responsible for validating a recently shipped product through exploratory testing, security observations, E2E automation, and GraphQL API automation.

## Tech Stack

* Bun
* TypeScript
* Playwright
* Product Hunt GraphQL API
* GitHub Actions

## Repository Structure

```text
spare-producthunt-qa-assignment/
│
├── api/
│   ├── graphqlClient.ts
│   └── producthunt.api.spec.ts
│
├── docs/
│   ├── TEST_STRATEGY.md
│   ├── FINDINGS.md
│   └── TEST_CASES.md
│
├── pages/
│   └── HomePage.ts
│
├── tests/
│   ├── homepage.spec.ts
│   ├── navigation.spec.ts
│   ├── product.spec.ts
│   └── search.spec.ts
│
├── utils/
│   └── securityCheck.ts
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── .env.example
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd spare-producthunt-qa-assignment
```

### 2. Install dependencies

```bash
bun install
```

### 3. Install Playwright browser

```bash
bunx playwright install chromium
```

### 4. Configure API token

Create a local `.env` file using `.env.example` as reference:

```env
PRODUCT_HUNT_TOKEN=your_token_here
```

Do not commit `.env` to GitHub.

## How to Run Each Suite

### Run E2E tests

```bash
bun run test:e2e
```

### Run API tests

```bash
bun run test:api
```

### Run all tests

```bash
bun run test:all
```

### Open Playwright report

```bash
bunx playwright show-report
```

## Test Results

At the time of submission:

* E2E suite contains 8 Playwright scenarios.
* API suite contains 9 GraphQL API tests.
* API tests passed successfully.
* E2E tests may be skipped on the live Product Hunt website when Cloudflare security verification appears.

## E2E Coverage

The E2E suite covers:

1. Homepage loads successfully.
2. Product Hunt logo is visible.
3. Main navigation area is available.
4. Sign-in entry point is available for unauthenticated users.
5. Product links are visible on homepage.
6. User can open a product detail page from homepage.
7. User can search using a valid keyword.
8. Search with blank spaces does not break the page.

## API Coverage

The API suite covers:

1. API behavior when token is not provided.
2. Posts query successful response.
3. Required product fields validation.
4. Vote/comment count numeric validation.
5. Product/post fetch by slug.
6. Invalid slug handling.
7. Invalid GraphQL query handling.
8. Sensitive field exposure check.
9. API response time smoke check.

## Important E2E Execution Note

Product Hunt is a live production website protected by Cloudflare security verification. During Playwright execution, the site may show a “Just a moment...” security verification page instead of the actual application.

I did not attempt to bypass this security control. The framework detects this condition and skips affected UI tests with a clear reason. In a real team setup, I would run these tests against an approved QA/test environment, allowlisted automation access, or a dedicated automation-friendly environment.

## Summary of Findings

Exploratory testing identified the following key findings:

* Newly launched product `TEST ABC Z` was not discoverable after launch, even when searching in the list.
* Clicking upvote while logged out opens the login popup, but the vote count temporarily changes before resetting after refresh.
* LinkedIn sign-in cancellation redirects to an authentication error screen instead of returning the user to the homepage or sign-in popup with a friendly message.
* Incorrect or repeated numbering appears on product cards while scrolling far down the product list.
* Comment count did not increase immediately after adding a comment.
* No explicit Home navigation link is visible; users need to know that clicking the logo returns to the homepage.
* First-time users may not get enough guidance about what Product Hunt does.
* Sign-in popup displayed multiple authentication options: LinkedIn, GitHub, X, Google, Facebook, and Apple.
* Google sign-in was manually tested.
* Application behavior was explored as both a signed-in user and a logged-out user.
* API automation validated public GraphQL response structure, required fields, invalid query handling, sensitive data exposure, and response time.

Detailed findings are documented in:

```text
docs/FINDINGS.md
```

## Architecture Decisions

### Risk-based coverage

I prioritized flows that directly impact discovery, engagement, launch visibility, authentication behavior, and data consistency.

### Page Object Model

I used a simple Page Object Model for E2E automation. Page-level locators and actions are kept in `pages/HomePage.ts`, while test files focus on scenarios and assertions.

### Ethical handling of Cloudflare

Because Product Hunt is a live production site, Cloudflare bot verification may appear during browser automation. I added a safe detection utility in `utils/securityCheck.ts` to skip affected tests instead of attempting to bypass production security.

### Stable automation strategy

Product Hunt content changes frequently, so I avoided hardcoding product names, vote counts, rankings, or dynamic content in E2E assertions.

### API automation separation

API tests are separated under the `api` folder and validate GraphQL behavior independently from UI tests. This provides more reliable automated coverage when live UI automation is blocked by production security controls.

## What I Would Do With More Time

With more time, I would add deeper authenticated test coverage using a dedicated test account, complete end-to-end validation for all social sign-in providers, and expand coverage for product launch, commenting, voting, and search indexing flows. I would also add accessibility checks, visual regression checks, improved CI reporting, and run E2E tests in an approved test environment or allowlisted automation setup to avoid live-site bot protection.

## Supporting Documents

* `docs/TEST_STRATEGY.md` — QA strategy and risk-based testing approach
* `docs/FINDINGS.md` — Exploratory testing and security assessment
* `docs/TEST_CASES.md` — E2E, API, and exploratory test cases
