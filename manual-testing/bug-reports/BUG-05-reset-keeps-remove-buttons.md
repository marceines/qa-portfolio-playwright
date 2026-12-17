# BUG-05: After Reset App State, products still show "Remove" although the cart is empty

| | |
|---|---|
| Found by | Test case [CRT-05](../detailed-test-cases.md#crt-05) |
| Severity | Medium |
| Priority | Low |
| Environment | <https://www.saucedemo.com>, Windows 11. Reproduced in Firefox, Google Chrome and Microsoft Edge |
| Reported | 2026-12-17 |
| Status | Open |

## Description

Reset App State empties the cart, but the Products page is not updated: the products that were in the cart still show "Remove" instead of "Add to cart". The page shows the right buttons again only after it is reloaded.

## Steps to reproduce

1. Sign in at <https://www.saucedemo.com> as `standard_user`, with an empty cart.
2. On the Products page, select "Add to cart" on "Sauce Labs Backpack" and "Sauce Labs Bike Light". The cart badge shows 2.
3. Open the menu and select "Reset App State".
4. Without reloading the page, look at the cart badge and at the buttons of both products.

## Expected result

The cart badge disappears, and both products show "Add to cart".

## Actual result

The cart badge disappears, but both products still show "Remove".

- Selecting "Remove" on one of them changes nothing in the cart. It only changes the button to "Add to cart", so a second click is needed to add the product again.
- Reloading the page shows "Add to cart" on both products.

## Evidence

![After Reset App State the cart icon has no badge, but the Backpack and the Bike Light still show "Remove"](../evidence/CRT-05-reset-keeps-remove-buttons.png)

## Impact

The page contradicts the cart: it says that two products are in a cart that is empty. A shopper who trusts the buttons may check out believing the products are in their order. The severity is Medium because the page misbehaves but the shopper can continue. The priority is Low because Reset App State is a menu option that few shoppers use, and reloading the page corrects it.
