# Exploratory Testing & Security Assessment

## Scope

Product explored: Product Hunt web application and GraphQL API.

Testing was performed from the perspective of a QA engineer validating a recently shipped product. The focus was on product discovery, search, authentication, product launch flow, comments, upvotes, product listing behavior, API responses, and basic security observations.

Testing was kept within ethical boundaries. No destructive testing, brute force attempts, spam actions, or unauthorized access attempts were performed.

---

# Features Explored

During exploratory testing, I covered the following Product Hunt areas:

1. Daily product listings and product discovery.
2. Product detail pages, including comments, reviews, upvotes, and team details.
3. Product search.
4. Product launch flow, including launch date selection and rescheduling.
5. Signed-in and logged-out user behavior.
6. Engagement actions such as upvote and comment.
7. Social sign-in options and selected authentication flows.
8. GraphQL network responses for public product data.

---

# Authentication Coverage

The sign-up/sign-in popup displayed the following authentication options:

- LinkedIn
- GitHub
- X
- Google
- Facebook
- Apple

Google sign-in was tested manually and the application was explored in both signed-in and logged-out states.

LinkedIn sign-in was tested for the cancellation scenario, where the user cancels the authentication instead of continuing.

GitHub, X, Facebook, and Apple sign-in options were observed but not fully tested end-to-end.

---

# Functional Findings

## PH-FUNC-001: Newly launched product was not discoverable through search/listing

**Area:** Product Launch / Search / Discovery  
**Severity:** High if reproducible  
**Type:** Functional / Discoverability  

### Steps to Reproduce

1. Launch a new product.
2. Product name used during testing: `TEST ABC Z`.
3. After launch, search for the product by name.
4. Check the product list/search results.

### Expected Result

A launched product should be discoverable through search or the relevant launch listing once it is published.

### Actual Result

The launched product `TEST ABC Z` could not be found after launch, even when searching in the list.

### Impact

Product visibility is critical for makers. If a launched product is not discoverable, users may not be able to find it, which can directly affect engagement and launch success.

### Recommendation

Verify whether there is an expected indexing delay after launch. If delay is expected, communicate it clearly to the user. If not expected, investigate the product publishing and search indexing workflow.

---

## PH-FUNC-002: Vote count temporarily changes for unauthenticated user before login is completed

**Area:** Upvote / Authentication / Engagement  
**Severity:** Medium  
**Type:** Functional / Authorization UX / Data Consistency  

### Steps to Reproduce

1. Open Product Hunt in a logged-out state.
2. Open any product card or product detail page.
3. Note the current vote count.
4. Click the upvote button.
5. Observe that the login/sign-in popup is displayed.
6. Observe the vote count before completing login.
7. Refresh the page and check the vote count again.

### Expected Result

For an unauthenticated user, the vote count should not change unless the user successfully logs in and the upvote action is completed.

### Actual Result

The login popup is displayed, but the vote count temporarily increases or decreases when the unauthenticated user clicks the upvote button. After refreshing the page, the vote count resets to the original value.

### Impact

This can confuse users because the UI appears to show that the vote action was completed even though the user is not logged in. Since the count resets after refresh, this appears to be a frontend state/optimistic update issue rather than a persisted backend authorization issue.

### Recommendation

The application should show the login popup before applying any vote count change. Vote count should update only after successful authentication and backend confirmation of the upvote action.

---

## PH-FUNC-003: LinkedIn sign-in cancellation redirects to authentication error screen

**Area:** Authentication / Social Sign-in  
**Severity:** Medium  
**Type:** Functional / UX  

### Steps to Reproduce

1. Open Product Hunt.
2. Click the sign-in/sign-up option.
3. Select LinkedIn sign-in.
4. On the LinkedIn authorization screen, click Cancel instead of Continue.

### Expected Result

User should be returned to the Product Hunt homepage or sign-in popup with a user-friendly message such as “LinkedIn sign-in was cancelled.”

### Actual Result

User is redirected to an authentication error screen.

### Impact

Cancelling a sign-in flow is a normal user action. Showing an authentication error screen may confuse users and make the sign-in experience feel broken.

### Recommendation

Handle OAuth cancellation separately and show a friendly message instead of a generic authentication error screen.

---

## PH-FUNC-004: Incorrect or repeated numbering visible on product cards while scrolling

**Area:** Product Listing / Ranking  
**Severity:** Medium  
**Type:** Functional / Data Consistency  

### Steps to Reproduce

1. Open the Product Hunt product list.
2. Scroll further down through the product list.
3. Observe product card numbering.

### Expected Result

Product numbering should remain sequential and consistent throughout the list.

### Actual Result

Incorrect or repeated numbering is visible on product cards as the user scrolls far down the product list.

### Impact

Product ranking/list numbering affects user trust. Repeated or incorrect numbering can confuse users about the actual product ranking.

### Recommendation

Review ranking/index calculation when loading additional products through pagination or infinite scroll.

---

## PH-FUNC-005: Comment count did not increase immediately after adding a comment

**Area:** Comments / Engagement  
**Severity:** Low to Medium  
**Type:** Functional / Data Sync  

### Steps to Reproduce

1. Open a product page where comments are allowed.
2. Add a new comment.
3. Observe the comment count immediately after posting.

### Expected Result

The comment count should increase immediately after the comment is successfully added.

### Actual Result

The comment count did not increase immediately after the user added a comment.

### Impact

This may confuse users because the comment appears to be added, but the count does not reflect the action immediately.

### Recommendation

Update the comment count after successful comment submission or refresh the count after backend confirmation.

---

# Usability Observations

## PH-UX-001: No explicit Home navigation link

**Area:** Navigation  
**Severity:** Low  
**Type:** Usability  

### Observation

There is no clearly visible Home navigation link. The user has to figure out that clicking the Product Hunt logo takes them back to the homepage.

### Impact

Experienced users may understand logo-based homepage navigation, but first-time users may not immediately know how to return to the homepage.

### Recommendation

Add a clear Home link in the main navigation or make homepage navigation more obvious for new users.

---

## PH-UX-002: First-time users may not get enough guidance about what Product Hunt does

**Area:** Onboarding / Product Understanding  
**Severity:** Low  
**Type:** Usability / Content Clarity  

### Observation

There is no proper information or guidance for a first-time user to quickly understand what the Product Hunt application does.

### Impact

New users may need additional context to understand that Product Hunt is used to discover, launch, review, and engage with new products.

### Recommendation

Add a short introductory message, onboarding text, or guided explanation for first-time users.

---

# API Observations

## PH-API-001: GraphQL API returns public product data

**Area:** GraphQL API  
**Severity:** Informational  
**Status:** Observed  

### Observation

Product Hunt uses GraphQL API responses to return product-related data such as id, name, slug, tagline, URL, vote count, and comment count.

### Impact

The frontend depends on API data. If the API response structure changes or returns incorrect values, product discovery and detail pages may break.

### Recommendation

Maintain API automation to validate response status, structure, required fields, invalid inputs, and sensitive data exposure.

---

## PH-API-002: Public API response did not expose obvious sensitive information

**Area:** API Data Exposure  
**Severity:** Informational  
**Status:** Pass based on automated API validation  

### Observation

API automation checks that obvious sensitive fields such as password, secret, access_token, private_key, and session are not present in the public response body.

### Impact

Public product APIs should only expose public product information.

### Recommendation

Continue expanding API security checks for authenticated flows and private user data.

---

# Security Observations

## PH-SEC-001: Unauthenticated engagement actions should not update visible state before authorization

**Area:** Authorization / UI State  
**Severity:** Medium  
**Status:** Observed  

### Observation

When a logged-out user clicks upvote, the login popup is shown, but the vote count temporarily changes before refreshing back to the original value.

### Impact

Although the vote does not appear to persist after refresh, the temporary UI update can mislead users and suggests frontend state is updated before authorization is confirmed.

### Recommendation

Do not update vote count for unauthenticated users until login and backend confirmation are completed.

---

## PH-SEC-002: Cloudflare security verification observed during Playwright automation

**Area:** Security / Automation Constraint  
**Severity:** Informational  
**Status:** Observed  

### Observation

During Playwright automation against the live Product Hunt website, Cloudflare security verification was displayed with the page title “Just a moment...”.

### Impact

This protects the production site from bot traffic, but it can make UI automation against the live production environment unstable or blocked.

### Recommendation

Do not bypass security verification. For reliable E2E automation, use an approved QA/test environment, allowlisted automation access, or a dedicated automation-friendly environment.

---

# Positive Results

The following areas worked or were validated during testing:

- Product listing was visible.
- Product detail pages opened successfully.
- Search functionality was available.
- Users could access the launch product flow.
- Users could select and reschedule launch dates.
- Product pages displayed comments, reviews, upvotes, and team details.
- Multiple sign-in options were available, including LinkedIn, GitHub, X, Google, Facebook, and Apple.
- Google sign-in was tested manually.
- Application behavior was explored for both signed-in and logged-out user states.
- API automation passed for GraphQL response structure and required field validation.
- No obvious sensitive fields were found in reviewed public API responses.