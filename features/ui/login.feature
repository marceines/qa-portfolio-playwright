Feature: Sign in
  A shopper signs in to Sauce Demo to see the products.
  A locked user, a wrong password or an empty field is refused with a clear message.

  Scenario: A standard user signs in
    Given I am on the sign-in page
    When I sign in as "standard_user"
    Then I see the products page

  Scenario Outline: Sign-in is refused with a clear message
    Given I am on the sign-in page
    When I sign in with username "<username>" and password "<password>"
    Then I see the error "<error>"

    Examples:
      | username        | password     | error                                                       |
      | locked_out_user | secret_sauce | Sorry, this user has been locked out.                       |
      | standard_user   | wrong        | Username and password do not match any user in this service |
      |                 | secret_sauce | Username is required                                        |
      | standard_user   |              | Password is required                                        |
