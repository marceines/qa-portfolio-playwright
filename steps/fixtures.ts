import { APIResponse } from '@playwright/test'
import { createBdd, test as base } from 'playwright-bdd'
import { BookingClient } from '../api/BookingClient'
import { CheckoutPage } from '../pages/CheckoutPage'
import { InventoryPage } from '../pages/InventoryPage'
import { LoginPage } from '../pages/LoginPage'

// What one scenario's steps share: the last API response and the booking it works on.
interface Scenario {
  response?: APIResponse
  bookingId?: number
}

export const test = base.extend<{
  loginPage: LoginPage
  inventoryPage: InventoryPage
  checkoutPage: CheckoutPage
  bookings: BookingClient
  scenario: Scenario
}>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  bookings: async ({ request }, use) => {
    const client = new BookingClient(request)
    await use(client)
    await client.deleteCreated()
  },
  // eslint-disable-next-line no-empty-pattern
  scenario: async ({}, use) => use({})
})

export const { Given, When, Then } = createBdd(test)
