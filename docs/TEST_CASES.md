# Test Cases

## E2E Automation Test Cases

| ID      | Scenario                                                          | Priority | Type              | Expected Result                                           |
| ------- | ----------------------------------------------------------------- | -------: | ----------------- | --------------------------------------------------------- |
| E2E-001 | Verify Product Hunt homepage loads successfully                   |     High | Smoke             | Homepage should load and page body should be visible      |
| E2E-002 | Verify Product Hunt logo is visible                               |   Medium | UI                | Product Hunt logo should be visible                       |
| E2E-003 | Verify main navigation area is available                          |   Medium | Smoke             | Main navigation links should be visible                   |
| E2E-004 | Verify sign-in entry point is available for unauthenticated users |     High | Authentication    | Sign-in option should be visible                          |
| E2E-005 | Verify product links are visible on homepage                      |     High | Product Discovery | At least one product link/card should be visible          |
| E2E-006 | Verify user can open product detail page from homepage            |     High | Functional        | Clicking a product should navigate to product detail page |
| E2E-007 | Verify user can search using a valid keyword                      |     High | Functional        | Search should accept keyword and show relevant content    |
| E2E-008 | Verify search with only blank spaces                              |   Medium | Edge Case         | Page should not break when whitespace search is submitted |

## API Automation Test Cases

| ID      | Scenario                                                            | Priority | Type                | Expected Result                                                                    |
| ------- | ------------------------------------------------------------------- | -------: | ------------------- | ---------------------------------------------------------------------------------- |
| API-001 | Verify API behavior when token is not provided                      |     High | Security / Negative | API should reject request or return controlled error                               |
| API-002 | Verify posts query returns successful response                      |     High | API Smoke           | API should return successful response with data                                    |
| API-003 | Verify required product fields are present                          |     High | Contract            | Response should include id, name, slug, tagline, and url                           |
| API-004 | Verify vote/comment count fields return valid numbers               |   Medium | Data Validation     | Counts should be numeric and greater than or equal to zero                         |
| API-005 | Verify product/post can be fetched by slug                          |     High | Functional API      | API should return the same product slug requested                                  |
| API-006 | Verify invalid product slug is handled safely                       |   Medium | Negative            | API should return null or controlled error, not crash                              |
| API-007 | Verify invalid GraphQL query returns errors                         |   Medium | Negative            | API should return GraphQL errors safely                                            |
| API-008 | Verify public API response does not expose obvious sensitive fields |     High | Security            | Response should not expose password, secret, access_token, private_key, or session |
| API-009 | Verify posts API responds within smoke threshold                    |   Medium | Performance Smoke   | API response should complete within acceptable threshold                           |

## Manual / Exploratory Test Cases

| ID      | Scenario                                                     | Priority | Expected Result                                                                                     |
| ------- | ------------------------------------------------------------ | -------: | --------------------------------------------------------------------------------------------------- |
| MAN-001 | Explore daily product listing                                |     High | Products launched for the day should be listed clearly                                              |
| MAN-002 | Explore search for any product                               |     High | User should be able to search and find relevant products                                            |
| MAN-003 | Explore product detail page                                  |     High | User should see product information, comments, reviews, upvotes, and team details                   |
| MAN-004 | Explore LinkedIn sign-in cancel flow                         |     High | User cancellation should return to Product Hunt with friendly message                               |
| MAN-005 | Click upvote while logged out and verify vote count behavior |     High | Login popup should appear and vote count should not change unless authentication succeeds           |
| MAN-006 | Add comment and verify comment count                         |   Medium | Comment should appear and count should update correctly                                             |
| MAN-007 | Explore long scrolling product list                          |   Medium | Product numbering should remain consistent                                                          |
| MAN-008 | Launch a new product                                         |     High | User should be able to launch product successfully with clear status                                |
| MAN-009 | Search launched product after launch                         |     High | Launched product should be discoverable after publishing/indexing                                   |
| MAN-010 | Select launch date                                           |   Medium | User should be able to select a launch date                                                         |
| MAN-011 | Reschedule launch date                                       |   Medium | User should be able to reschedule launch where allowed                                              |
| MAN-012 | Verify Home navigation behavior                              |      Low | User should clearly understand how to return to homepage                                            |
| MAN-013 | Review first-time user guidance                              |      Low | First-time user should understand what Product Hunt does                                            |
| MAN-014 | Inspect API response for public product data                 |     High | API should return expected public fields only                                                       |
| MAN-015 | Inspect Cloudflare behavior during automation                |   Medium | Automation should not bypass production security verification                                       |
| MAN-016 | Verify available sign-in options                             |   Medium | Sign-in popup should display providers such as LinkedIn, GitHub, X, Google, Facebook, and Apple     |
| MAN-017 | Test Google sign-in flow                                     |     High | User should be able to sign in successfully using Google                                            |
| MAN-018 | Explore application as signed-in user                        |     High | Signed-in user should be able to access allowed actions such as engagement and launch-related flows |
| MAN-019 | Explore application as logged-out user                       |     High | Logged-out user should be restricted from protected actions and prompted to sign in                 |
| MAN-020 | Test LinkedIn sign-in cancellation flow                      |   Medium | Cancelling LinkedIn sign-in should return user to Product Hunt with a friendly cancellation message |
| MAN-021 | Observe untested social sign-in providers                    |      Low | GitHub, X, Facebook, and Apple options should be listed as observed but not fully tested            |

## Automation Selection Rationale

The automated E2E scenarios were selected from stable smoke/regression flows such as homepage, navigation, search, product discovery, and sign-in entry point. These are useful for quick feedback and CI readiness.

The API tests focus on GraphQL response status, required fields, invalid input handling, sensitive data exposure, and response time because the frontend depends heavily on API data.

Manual exploratory testing remains important for launch flow, comment behavior, vote count behavior, OAuth cancellation, ranking inconsistencies, and usability observations because these areas require human judgment and may be difficult to validate reliably against a live production site.
