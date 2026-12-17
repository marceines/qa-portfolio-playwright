# BUG-03: The session ends 10 minutes after sign-in, even while the shopper is active

| | |
|---|---|
| Found by | Exploratory testing, after completing an order |
| Related | [BUG-04](BUG-04-sign-in-error-cut-off.md): the message shown when the session has ended is cut off |
| Severity | Medium |
| Priority | High |
| Environment | <https://www.saucedemo.com>, Windows 11. Reproduced in Firefox and Google Chrome |
| Reported | 2026-12-17 |
| Status | Open |

## Description

The shopper is signed out 10 minutes after signing in, without selecting Logout, even while using the shop. Their next action opens the sign-in page with a message that does not say why: "You can only access '/inventory.html' when you are logged in."

The session is stored in the `session-username` cookie. It is created at sign-in with an expiry of 600 seconds, and using the shop does not extend it: after 10, 20 and 30 seconds of activity (opening the cart, adding and removing a product), the time left was 590, 579 and 569 seconds.

## Steps to reproduce

1. Sign in at <https://www.saucedemo.com> as `standard_user`.
2. Add "Sauce Labs Backpack" to the cart, select the cart icon, then "Checkout".
3. Enter first name `qa`, last name `user`, postal code `12345`, and select "Continue".
4. Select "Finish". "Thank you for your order!" is shown.
5. Wait until more than 10 minutes have passed since step 1.
6. Select "Back Home".

## Expected result

"Back Home" opens the Products page, with the shopper still signed in. A shopper who is using the shop is not signed out.

If the session has to end after a time without activity, the sign-in page says so, for example "Your session has expired. Please sign in again."

## Actual result

"Back Home" opens the sign-in page with "Epic sadface: You can only access '/inventory.html' when you are logged in." The shopper never selected Logout.

## Evidence

The recording starts on the order confirmation, more than 10 minutes after signing in, and shows "Back Home" opening the sign-in page.

![After the order is confirmed, Back Home opens the sign-in page instead of the products](../evidence/BUG-03-session-expired-back-home.gif)

## Impact

A shopper who takes more than 10 minutes to browse and check out is signed out in the middle of their purchase, with a message that suggests they did something wrong. The severity is Medium because they can sign in again and continue. The priority is High because it interrupts the main purchase flow for any shopper who is not fast.

## Question for the product owner

A session time limit can be intentional. The question is whether it should count from the sign-in, as now, or from the shopper's last action, which is the usual behavior for a web shop.
