# Test plan: Sauce Demo

| | |
|---|---|
| Application | [Sauce Demo](https://www.saucedemo.com), a public practice web shop |
| Author | Marcela Barrionuevo |
| Test cases | [test-cases.md](test-cases.md) |

## Goal

Check that a shopper can sign in, find a product, and buy it at the right price, and that the shop refuses invalid input with a clear message.

## Scope

**In scope:** sign-in and sign-out, the product list and details, the cart, and checkout from the shopper's information to the confirmation.

**Out of scope:**

- Payment and shipping: the app shows fixed demo values and processes neither.
- Performance and security testing: this is a shared public site that belongs to someone else.
- The Restful Booker API, which has its own [automated scenarios](../features/api/booking.feature).

## Risks and priorities

The app has no written requirements, so expected results come from its own messages and from what a shopper would expect of a web shop. Risk decides what is tested first and in most depth.

| Risk | Likelihood | Impact | Priority | How it is covered |
|---|---|---|---|---|
| The shopper is charged the wrong total | Medium | High | High | Item total, tax and total checked against the product prices |
| The shopper cannot complete a purchase | Low | High | High | End-to-end purchase, automated |
| Someone reaches the shop without signing in | Low | High | High | Direct URL, and the Back button after signing out |
| An order is accepted with missing or meaningless data | High | Medium | High | Empty fields, spaces only, empty cart |
| The cart loses or keeps the wrong products | Medium | Medium | Medium | Add, remove, reload, cancel, reset |
| Products are listed in the wrong order or with the wrong details | Medium | Low | Low | Sorting, and list against details page |

## Approach

1. **Smoke:** run the automated suite (`npm run test:ui`). If sign-in or the purchase fails, stop and report before testing further.
2. **Test cases:** run the manual cases in priority order, High first.
3. **Exploratory sessions:** time-boxed, focused on the areas where the cases found problems, and on the demo users `problem_user`, `error_user` and `visual_user`.
4. **Retest and regression:** retest each fix, then run the automated suite again.

### What is automated, and what is not

A case is automated when it is run often, has a clear pass or fail result, and covers a high risk or a set of similar inputs. A case stays manual when it needs a person's judgment, such as the look of a page, or when it is run too rarely to repay the maintenance.

## Environment and test data

| | |
|---|---|
| Browsers | Firefox, Google Chrome and Microsoft Edge, on Windows 11. Every case runs in all three; screenshots and recordings are taken in Firefox |
| Screen size | Desktop, 1920×1080 |
| Users | The demo users listed on the sign-in page, with the password published there |
| Starting state | A normal browser window. The cart is kept in the browser, even after signing out, so it is emptied from the cart page before each case that needs it empty |

## Entry and exit criteria

**Start when** the site is reachable and a standard user can sign in.

**Finish when:**

- every High and Medium case has been run
- every failure has a bug report with steps, expected and actual results, and evidence
- no Critical or High severity bug is open, or the decision to accept it is recorded

## Bug severity

| Severity | Meaning | Example |
|---|---|---|
| Critical | A main flow is blocked, with no workaround | Nobody can sign in |
| High | A main flow gives a wrong result | The order total is wrong |
| Medium | A feature misbehaves, but the shopper can continue | A removed product still shows "Remove" |
| Low | Cosmetic, or a small wording problem | A misaligned label |

## Deliverables

This plan, the [test cases](test-cases.md), the [step-by-step test cases](detailed-test-cases.md), the bug reports, and a short summary of each test run: [run 1](test-run-summary.md).
