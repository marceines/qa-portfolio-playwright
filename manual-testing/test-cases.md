# Test cases: Sauce Demo

Part of the [test plan](test-plan.md). There are 26 cases: 9 automated and 17 manual. Five of them are also written [step by step](detailed-test-cases.md).

**Unless a case says otherwise**, start with an empty cart, signed in at <https://www.saucedemo.com> as `standard_user` with the password shown on the sign-in page. "Valid information" means first name `qa`, last name `user` and postal code `12345`.

**Coverage:** *Automated* cases run in [login.feature](../features/ui/login.feature) or [checkout.feature](../features/ui/checkout.feature). *Manual* cases are run by hand.

## Sign-in

All of these start signed out, except LOG-08.

| ID | Case | Steps | Expected result | Priority | Coverage |
|---|---|---|---|---|---|
| LOG-01 | Valid user | Sign in as `standard_user` | The Products page opens | High | Automated |
| LOG-02 | Locked user | Sign in as `locked_out_user` with the valid password | Refused: "Sorry, this user has been locked out." | High | Automated |
| LOG-03 | Wrong password | Sign in as `standard_user` with password `wrong` | Refused: "Username and password do not match any user in this service" | High | Automated |
| LOG-04 | Empty username | Enter only the password, then select Login | Refused: "Username is required" | Medium | Automated |
| LOG-05 | Empty password | Enter only the username, then select Login | Refused: "Password is required" | Medium | Automated |
| LOG-06 | Username in another case | Sign in as `Standard_User` with the valid password | Refused, with the same message as LOG-03 | Low | Manual |
| LOG-07 | Direct URL without signing in | Open `/inventory.html` | The sign-in page opens with "You can only access '/inventory.html' when you are logged in." | High | Manual |
| LOG-08 | Back button after signing out | 1. Sign in<br>2. Select Logout in the menu<br>3. Press the browser's Back button | The products are not shown; the sign-in page opens with the message from LOG-07 | High | Manual |

## Products

| ID | Case | Steps | Expected result | Priority | Coverage |
|---|---|---|---|---|---|
| PRD-01 | Sort by price, low to high | Choose "Price (low to high)" | Prices never decrease down the list, from $7.99 to $49.99 | Low | Automated |
| PRD-02 | Sort by price, high to low | Choose "Price (high to low)" | Prices never increase down the list, from $49.99 to $7.99 | Low | Manual |
| PRD-03 | Sort by name, Z to A | Choose "Name (Z to A)" | Names are in reverse alphabetical order, starting with "Test.allTheThings() T-Shirt (Red)" | Low | Manual |
| PRD-04 | Details match the list | 1. Note the name, description and price of "Sauce Labs Backpack"<br>2. Open the product | The details page shows the same name, description and price ($29.99) | Medium | Manual |
| PRD-05 | Product pictures | Compare each picture with its product name | All 6 products show their own picture, undistorted | Low | Manual |

## Cart

| ID | Case | Steps | Expected result | Priority | Coverage |
|---|---|---|---|---|---|
| CRT-01 | Add two products | Add "Sauce Labs Backpack" and "Sauce Labs Bike Light" | The cart badge shows 2 | High | Automated |
| CRT-02 | Remove from the product list | 1. Add both products from CRT-01<br>2. Select Remove on the Bike Light<br>3. Open the cart | The badge shows 1, and the cart lists only the Backpack | Medium | Manual |
| CRT-03 | Remove in the cart | 1. Add the Backpack<br>2. Open the cart<br>3. Select Remove | The cart is empty and the badge disappears | Medium | Manual |
| CRT-04 | Reload the page | 1. Add both products from CRT-01<br>2. Reload the page | The badge still shows 2 | Medium | Manual |
| CRT-05 | Reset the app state | 1. Add the Backpack<br>2. Select Reset App State in the menu, without reloading | The badge disappears, and the Backpack's button goes back to "Add to cart" | Medium | Manual |

## Checkout

| ID | Case | Steps | Expected result | Priority | Coverage |
|---|---|---|---|---|---|
| CHK-01 | Buy two products | 1. Add both products from CRT-01<br>2. Check out with valid information<br>3. Select Finish | The summary lists both products, the item total is the sum of their prices, and the order ends with "Thank you for your order!" | High | Automated |
| CHK-02 | Missing postal code | Add a product and check out with no postal code | Refused: "Postal Code is required" | High | Automated |
| CHK-03 | Missing first name | Add a product and check out with no first name | Refused: "First Name is required" | Medium | Manual |
| CHK-04 | Missing last name | Add a product and check out with no last name | Refused: "Last Name is required" | Medium | Manual |
| CHK-05 | Tax and total | 1. Add both products from CRT-01<br>2. Check out with valid information, up to the summary | Item total $39.98, tax $3.20, total $43.18 | High | Manual |
| CHK-06 | Cancel checkout | 1. Add a product<br>2. Start the checkout<br>3. Select Cancel | The cart opens, and still has the product | Medium | Manual |
| CHK-07 | Empty cart | Open the empty cart and try to check out | No order can be placed without products | High | Manual |
| CHK-08 | Only spaces in the form | Add a product and check out with one space in each field | Refused, as if the fields were empty | High | Manual |

## Where the expected results come from

Sauce Demo has no written requirements. Messages, prices and totals are the ones the app shows. CRT-05, CHK-07 and CHK-08 instead describe what a shopper would expect of a web shop, so a failure there is a bug to discuss with the product owner, not a broken documented rule.
