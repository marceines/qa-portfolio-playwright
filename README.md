# QA portfolio: manual testing and Playwright automation

![tests](https://github.com/marceines/qa-portfolio-playwright/actions/workflows/tests.yml/badge.svg)

I am a QA engineer with more than 14 years of manual testing, API testing with Postman, and test automation with Playwright on a real project at Jalasoft.

This portfolio shows both sides of that work on two public practice apps:

- **[Manual testing](#manual-testing):** a risk-based test plan, test cases, a test run in three browsers, and the bugs it found.
- **Automation:** UI and API tests written the way I work on real projects: business-readable Gherkin scenarios, reusable steps, page objects, and a suite that has to be reliable before anything is merged.

| App | What is tested |
|---|---|
| [Sauce Demo](https://www.saucedemo.com) (web shop) | Sign-in and its error messages, adding to the cart, checkout with totals, sorting |
| [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) (REST API) | Create, read, update and delete a booking, and token-protected changes |

## Manual testing

Sauce Demo, tested by hand in Firefox, Google Chrome and Microsoft Edge.

| Document | What it contains |
|---|---|
| [Test plan](manual-testing/test-plan.md) | Scope, risks and priorities, approach, environment, entry and exit criteria, bug severity |
| [Test cases](manual-testing/test-cases.md) | 26 cases for sign-in, products, cart and checkout; 9 of them are automated |
| [Step-by-step test cases](manual-testing/detailed-test-cases.md) | The 5 highest-risk cases in full, with the evidence of their run |
| [Test run summary](manual-testing/test-run-summary.md) | Results, bugs by severity, exit criteria, and the release recommendation |
| [Bug reports](manual-testing/bug-reports/) | 5 bugs, each with steps to reproduce, expected and actual results, evidence and impact |

The run found five bugs. The most serious one is that the checkout accepts a name and postal code made only of spaces, and confirms an order that could not be delivered ([BUG-02](manual-testing/bug-reports/BUG-02-spaces-accepted-at-checkout.md)). Another one, a session that ends 10 minutes after sign-in even while the shopper is active, was found by exploratory testing ([BUG-03](manual-testing/bug-reports/BUG-03-session-expires-while-active.md)).

## Automation stack

- [Playwright](https://playwright.dev) for the browser and the API requests
- [playwright-bdd](https://vitalets.github.io/playwright-bdd) to run Gherkin feature files as Playwright tests
- TypeScript
- GitHub Actions: runs on every push, on pull requests and daily, and keeps the HTML report as an artifact

## Run it

```bash
npm ci
npx playwright install chromium
npm test            # everything
npm run test:ui     # Sauce Demo only
npm run test:api    # Restful Booker only
npm run report      # open the last HTML report
```

## How it is organized

```
manual-testing/           test plan, test cases, test run summary, bug reports and their evidence
features/
  ui/login.feature        sign-in, including a Scenario Outline of refused sign-ins
  ui/checkout.feature     cart, checkout, totals and sorting
  api/booking.feature     the booking API, with and without a token
steps/
  fixtures.ts             page objects, the API client and per-scenario state, as Playwright fixtures
  ui.steps.ts             steps for Sauce Demo
  api.steps.ts            steps for Restful Booker
pages/                    page objects: one class per screen, locators in one place
api/BookingClient.ts      the booking API client
playwright.config.ts      one Playwright project per app, each with its own base URL
```

## Design choices

- **Scenarios describe behavior, not clicks.** A step such as `When I check out as "Ada" "Lovelace" with postal code "12345"` hides the form; the page object knows the fields. If the UI changes, one page object changes, not every scenario.
- **Stable locators.** Elements are found by their `data-test` attribute (`getByTestId`) or by role, never by CSS position. Playwright's auto-waiting and web-first assertions (`await expect(...)`) replace fixed sleeps.
- **No retries.** A test that only passes on a second try is flaky, and a retry would hide it. My rule before merging a new scenario: **three consecutive clean runs** with retries off.
- **Tests clean up after themselves.** Every booking a scenario creates is deleted when the scenario ends, even if it failed, and a failed cleanup fails the test, so nothing is left behind.
- **Assertions check meaning, not only presence.** For example, the order's item total is compared with the sum of the item prices, and a refused update is followed by a read that proves the price did not change.
- **Negative paths are first-class.** These include a locked user, a wrong password, empty fields, a missing postal code, and a change without a token (403).

## Notes on the practice apps

- Both apps are public demos. Their demo credentials (`standard_user` / `secret_sauce`, `admin` / `password123`) are published by their authors. Set `SAUCE_PASSWORD`, `BOOKER_USER` and `BOOKER_PASSWORD` to use others.
- Restful Booker has a few documented quirks that the tests assert as they are, such as `201 Created` for a successful delete. Restful Booker is sometimes slow or resets its data, so a failure there may be the service rather than the tests. The daily run helps tell the two apart.

## Author

**Marcela Barrionuevo**, QA Engineer · [LinkedIn](https://www.linkedin.com/in/marcela-ines-barrionuevo-zambrana-496781198/) · [GitHub](https://github.com/marceines)
