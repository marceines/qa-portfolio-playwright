Feature: Bookings API
  The booking API of Restful Booker: create, read, update and delete a booking.
  Changing or deleting a booking needs a token; every booking a scenario creates is deleted afterwards.

  Scenario: A created booking can be read back
    When I create a booking for "Ada Lovelace" from "2026-12-01" to "2026-12-05"
    Then the response status is 200
    When I read the booking
    Then the response status is 200
    And the booking is for "Ada Lovelace" from "2026-12-01" to "2026-12-05"

  Scenario: An authenticated user changes a booking
    Given a booking for "Ada Lovelace" exists
    When I change its total price to 250 with a token
    Then the response status is 200
    And the booking's total price is 250

  Scenario: Changing a booking needs a token
    Given a booking for "Ada Lovelace" exists
    When I change its total price to 250 without a token
    Then the response status is 403
    And the booking's total price is 120

  Scenario: A deleted booking is gone
    Given a booking for "Ada Lovelace" exists
    When I delete the booking with a token
    Then the response status is 201
    And reading the booking answers 404
