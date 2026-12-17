# BUG-02: Checkout accepts first name, last name and postal code made only of spaces

| | |
|---|---|
| Found by | Test case [CHK-08](../detailed-test-cases.md#chk-08) |
| Severity | High |
| Priority | High |
| Environment | <https://www.saucedemo.com>, Windows 11. Reproduced in Firefox, Google Chrome and Microsoft Edge |
| Reported | 2026-12-17 |
| Status | Open |

## Description

The shopper's information form refuses empty fields, but accepts fields that contain only a space. The order is then confirmed without a name or a postal code.

## Steps to reproduce

1. Sign in at <https://www.saucedemo.com> as `standard_user`.
2. Add "Sauce Labs Backpack" to the cart.
3. Select the cart icon, then "Checkout".
4. Type one space in "First Name", "Last Name" and "Zip/Postal Code". The fields' placeholder texts disappear.
5. Select "Continue".
6. Select "Finish".

## Expected result

At step 5 the form stays open with "Error: First Name is required", the same as when the fields are empty.

## Actual result

- Step 5 opens "Checkout: Overview" with the Backpack and a total of $32.39.
- Step 6 opens "Checkout: Complete!" with "Thank you for your order!".

With the fields empty, the same form correctly shows "Error: First Name is required".

## Evidence

The recording first shows the form refusing empty fields, then accepting spaces, up to the confirmed order.

![The form refuses empty fields, accepts spaces, and the order is confirmed](../evidence/CHK-08-spaces-accepted.gif)

## Impact

In a real shop, an order with no name and no postal code cannot be delivered or matched to a customer, and the shopper is not told that anything is missing. The severity is High because the main purchase flow produces an order that cannot be fulfilled. The priority is High because the fix is small: trim the fields before checking that they are not empty.
