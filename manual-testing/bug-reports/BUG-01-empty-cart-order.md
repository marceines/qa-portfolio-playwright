# BUG-01: An order can be placed with an empty cart

| | |
|---|---|
| Found by | Test case [CHK-07](../detailed-test-cases.md#chk-07) |
| Severity | Medium |
| Priority | High |
| Environment | <https://www.saucedemo.com>, Windows 11. Reproduced in Firefox, Google Chrome and Microsoft Edge |
| Reported | 2026-12-17 |
| Status | Open |

## Description

A shopper with an empty cart can go through the whole checkout and receive "Thank you for your order!". The order has no products and a total of $0.00, and the app never says that the cart is empty.

## Steps to reproduce

1. Sign in at <https://www.saucedemo.com> as `standard_user`, with an empty cart.
2. Select the cart icon. The cart opens with no products.
3. Select "Checkout".
4. Enter first name `qa`, last name `user`, postal code `12345`, and select "Continue".
5. On "Checkout: Overview", select "Finish".

## Expected result

The checkout stops before the order is confirmed, at step 3 at the latest: "Checkout" is disabled, or the app shows that the cart is empty.

## Actual result

- Step 3 opens the information form.
- Step 4 opens "Checkout: Overview" with no products, "Item total: $0", "Tax: $0.00" and "Total: $0.00".
- Step 5 opens "Checkout: Complete!" with "Thank you for your order!" and "Your order has been dispatched".

Reproduced every time it was tried.

## Evidence

![The empty order summary, and the confirmation after selecting Finish](../evidence/CHK-07-empty-order-confirmed.png)

## Impact

In a real shop, every empty order would reach order processing, and the shopper is told that an order with nothing in it "has been dispatched". The severity is Medium because no money is charged and the shopper can keep shopping. The priority is High because the fix is small and the problem is visible to every shopper.