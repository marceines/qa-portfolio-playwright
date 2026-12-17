# Test run summary: Sauce Demo, run 1

| | |
|---|---|
| Date | 2026-12-17 |
| Tester | Marcela Barrionuevo |
| Plan | [Test plan](test-plan.md) |
| Environment | <https://www.saucedemo.com>, Windows 11, desktop. Firefox, Google Chrome and Microsoft Edge |

## Recommendation: not ready for release

One High severity bug is open: the checkout accepts a name and postal code made only of spaces, so orders are confirmed that cannot be delivered ([BUG-02](bug-reports/BUG-02-spaces-accepted-at-checkout.md)). The plan's exit criteria do not allow a release with an open High severity bug unless the decision to accept it is recorded.

Recommended next steps:

1. Fix the three High priority bugs: BUG-02, [BUG-01](bug-reports/BUG-01-empty-cart-order.md) and [BUG-03](bug-reports/BUG-03-session-expires-while-active.md).
2. Run the 12 manual cases that this run did not cover.
3. Retest the fixes, then run the automated suite again.

## What was run

This run covered the five highest-risk cases, written [step by step](detailed-test-cases.md), in all three browsers, plus the automated suite.

| Case | Title | Priority | Result | Bug |
|---|---|---|---|---|
| CHK-05 | Order summary shows the correct tax and total | High | Passed | |
| CHK-07 | An order cannot be placed with an empty cart | High | Failed | BUG-01 |
| CHK-08 | Checkout refuses information made only of spaces | High | Failed | BUG-02 |
| LOG-08 | Products are not accessible with the Back button after signing out | High | Passed | BUG-04, found during the case |
| CRT-05 | Reset App State clears the cart and the product buttons | Medium | Failed | BUG-05 |

**Automated suite:** 12 of 12 tests passed, 8 for Sauce Demo and 4 for the Restful Booker API. They cover 9 of the 26 cases in the [overview](test-cases.md).

**Exploratory testing** found [BUG-03](bug-reports/BUG-03-session-expires-while-active.md) after an order was completed.

**Not run:** 12 manual cases from the overview.

- High and Medium: LOG-07, PRD-04, CRT-02, CRT-03, CRT-04, CHK-03, CHK-04, CHK-06
- Low: LOG-06, PRD-02, PRD-03, PRD-05

## Bugs

| ID | Title | Severity | Priority |
|---|---|---|---|
| [BUG-02](bug-reports/BUG-02-spaces-accepted-at-checkout.md) | Checkout accepts first name, last name and postal code made only of spaces | High | High |
| [BUG-01](bug-reports/BUG-01-empty-cart-order.md) | An order can be placed with an empty cart | Medium | High |
| [BUG-03](bug-reports/BUG-03-session-expires-while-active.md) | The session ends 10 minutes after sign-in, even while the shopper is active | Medium | High |
| [BUG-05](bug-reports/BUG-05-reset-keeps-remove-buttons.md) | After Reset App State, products still show "Remove" although the cart is empty | Medium | Low |
| [BUG-04](bug-reports/BUG-04-sign-in-error-cut-off.md) | The sign-in error about '/inventory.html' is cut off | Low | Medium |

Two patterns stand out. The checkout trusts its input: it accepts an empty cart and blank fields. The shopper's state can disagree with what the page shows: the cart after a reset, and a session that ends without warning. The cases not yet run on the cart and the checkout (CRT-02 to CRT-04, CHK-03, CHK-04, CHK-06) are the most likely to find more bugs of the same kind.

## Exit criteria

| Criterion | Met | Detail |
|---|---|---|
| Every High and Medium case has been run | No | 8 High and Medium cases are not run yet |
| Every failure has a bug report with evidence | Yes | 3 failed cases, 5 bug reports, each with a screenshot or a recording |
| No Critical or High severity bug is open, or its acceptance is recorded | No | BUG-02 is open |
