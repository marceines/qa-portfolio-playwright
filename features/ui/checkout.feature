Feature: Shopping and checkout
  A signed-in shopper adds products to the cart, checks out and gets an order confirmation.

  Background:
    Given I am signed in as "standard_user"

  Scenario: A shopper buys two products
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge shows 2
    When I check out as "Ada" "Lovelace" with postal code "12345"
    Then the order summary lists "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    And the item total is the sum of their prices
    When I finish the order
    Then the order is confirmed with "Thank you for your order!"

  Scenario: Checkout asks for the postal code
    When I add "Sauce Labs Backpack" to the cart
    And I check out as "Ada" "Lovelace" with postal code ""
    Then I see the error "Postal Code is required"

  Scenario: Products sort by price, low to high
    When I sort the products by "Price (low to high)"
    Then the product prices are in ascending order
