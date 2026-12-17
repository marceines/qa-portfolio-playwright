# Detailed test cases: Sauce Demo

Step-by-step versions of five cases from the [test case overview](test-cases.md). They were chosen because they carry the most risk, or because the expected result needs exact steps to check.

Any of the browsers in the [test plan](test-plan.md#environment-and-test-data) can be used, in a normal window. The cart is kept in the browser, even after signing out, so check that it matches each case's requirements before starting.

| ID | Title | Priority |
|---|---|---|
| [CHK-05](#chk-05) | Order summary shows the correct tax and total | High |
| [CHK-07](#chk-07) | An order cannot be placed with an empty cart | High |
| [CHK-08](#chk-08) | Checkout refuses information made only of spaces | High |
| [LOG-08](#log-08) | Products are not accessible with the Back button after signing out | High |
| [CRT-05](#crt-05) | Reset App State clears the cart and the product buttons | Medium |

<a id="chk-05"></a>

## CHK-05

**Title:** Order summary shows the correct tax and total

**Description:** Verify that the item total, the tax and the total are correct when a shopper buys two products with different prices.

**Requirements:**

- Signed in at <https://www.saucedemo.com> as `standard_user`
- An empty cart
- Products: "Sauce Labs Backpack" ($29.99) and "Sauce Labs Bike Light" ($9.99)
- Shopper: first name `qa`, last name `user`, postal code `12345`

| # | Step | Expected result |
|---|---|---|
| 1 | On the Products page, select "Add to cart" on both products | The cart badge shows 2 |
| 2 | Select the cart icon | The cart lists both products, with quantity 1 and the prices above |
| 3 | Select "Checkout" | The shopper's information form opens |
| 4 | Enter the shopper's information and select "Continue" | The order summary lists both products with the same prices |
| 5 | Check the item total | Item total: $39.98 |
| 6 | Check the tax | Tax: $3.20 |
| 7 | Check the total | Total: $43.18, the sum of the item total and the tax |

**Evidence:** the order summary, with the page URL, the product prices and the totals highlighted.

![CHK-05: order summary with item total $39.98, tax $3.20 and total $43.18](evidence/CHK-05-order-summary.png)

<a id="chk-07"></a>

## CHK-07

**Title:** An order cannot be placed with an empty cart

**Description:** Verify that a shopper who has not added any product cannot complete an order.

**Requirements:**

- Signed in at <https://www.saucedemo.com> as `standard_user`
- An empty cart
- If the information form opens: first name `qa`, last name `user`, postal code `12345`

| # | Step | Expected result |
|---|---|---|
| 1 | On the Products page, check the cart icon | It shows no badge |
| 2 | Select the cart icon | The cart opens with no products |
| 3 | Try to check out. If the app allows it, enter the shopper's information and continue as far as possible | The app stops the checkout before the order is confirmed, and the shopper can tell that the cart is empty |

**Evidence:** the order summary lists no products and a total of $0.00, and Finish still confirms the order. Reported as [BUG-01](bug-reports/BUG-01-empty-cart-order.md).

![CHK-07: an order with no products reaches "Thank you for your order!"](evidence/CHK-07-empty-order-confirmed.png)

<a id="chk-08"></a>

## CHK-08

**Title:** Checkout refuses information made only of spaces

**Description:** Verify that first name, last name and postal code are treated as empty when they contain only spaces, so that no order is accepted without the shopper's information.

**Requirements:**

- Signed in at <https://www.saucedemo.com> as `standard_user`
- "Sauce Labs Backpack" in the cart

| # | Step | Expected result |
|---|---|---|
| 1 | Select the cart icon, then "Checkout" | The shopper's information form opens, with empty fields |
| 2 | Type one space in each of the three fields | The fields contain no visible text |
| 3 | Select "Continue" | The form stays open with the error "First Name is required", the same as when the fields are empty |

**Evidence:** with empty fields the form is refused, as expected. With one space in each field, "Continue" opens the order summary and "Finish" confirms the order. Reported as [BUG-02](bug-reports/BUG-02-spaces-accepted-at-checkout.md).

![CHK-08: the form refuses empty fields, but accepts spaces, and the order is confirmed](evidence/CHK-08-spaces-accepted.gif)

<a id="log-08"></a>

## LOG-08

**Title:** Products are not accessible with the Back button after signing out

**Description:** Verify that signing out ends the session, so that another person using the same browser cannot return to the shop with the Back button.

**Requirements:**

- Signed out, on the sign-in page at <https://www.saucedemo.com>
- User: `standard_user`, with the password shown on the sign-in page

| # | Step | Expected result |
|---|---|---|
| 1 | Sign in | The Products page opens |
| 2 | Open the menu and select "Logout" | The sign-in page opens |
| 3 | Press the browser's Back button | The products are not shown. The sign-in page opens with "You can only access '/inventory.html' when you are logged in." |

**Evidence:** after "Logout", the browser's Back button is selected. The products are not shown again, and the sign-in page shows the message. The case passes. The message does not fit in its box, which is reported as [BUG-04](bug-reports/BUG-04-sign-in-error-cut-off.md).

![LOG-08: after Logout, the Back button opens the sign-in page with the message, instead of the products](evidence/LOG-08-back-after-logout.png)

<a id="crt-05"></a>

## CRT-05

**Title:** Reset App State clears the cart and the product buttons

**Description:** Verify that Reset App State empties the cart and that the product list shows it immediately, without reloading the page.

**Requirements:**

- Signed in at <https://www.saucedemo.com> as `standard_user`
- An empty cart

| # | Step | Expected result |
|---|---|---|
| 1 | On the Products page, select "Add to cart" on "Sauce Labs Backpack" | The cart badge shows 1, and the product's button changes to "Remove" |
| 2 | Open the menu and select "Reset App State" | The cart badge disappears |
| 3 | Without reloading the page, close the menu and check the Backpack's button | The button shows "Add to cart" again |

**Evidence:** run with two products in the cart. After Reset App State the cart badge disappears, but both products still show "Remove". Reported as [BUG-05](bug-reports/BUG-05-reset-keeps-remove-buttons.md).

![CRT-05: after Reset App State the cart is empty, but the Backpack and the Bike Light still show "Remove"](evidence/CRT-05-reset-keeps-remove-buttons.png)
