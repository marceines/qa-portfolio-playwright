import { expect } from '@playwright/test'
import { bookingFor } from '../api/BookingClient'
import { Given, Then, When } from './fixtures'

When(
  'I create a booking for {string} from {string} to {string}',
  async ({ bookings, scenario }, name: string, checkin: string, checkout: string) => {
    scenario.response = await bookings.create(bookingFor(name, checkin, checkout))
    scenario.bookingId = (await scenario.response.json()).bookingid
  }
)

Given('a booking for {string} exists', async ({ bookings, scenario }, name: string) => {
  const response = await bookings.create(bookingFor(name))
  expect(response.status(), 'creating the booking').toBe(200)
  scenario.bookingId = (await response.json()).bookingid
})

When('I read the booking', async ({ bookings, scenario }) => {
  scenario.response = await bookings.get(scenario.bookingId!)
})

When('I change its total price to {int} with a token', async ({ bookings, scenario }, price: number) => {
  scenario.response = await bookings.update(scenario.bookingId!, { ...bookingFor('Ada Lovelace'), totalprice: price }, { withToken: true })
})

When('I change its total price to {int} without a token', async ({ bookings, scenario }, price: number) => {
  scenario.response = await bookings.update(scenario.bookingId!, { ...bookingFor('Ada Lovelace'), totalprice: price }, { withToken: false })
})

When('I delete the booking with a token', async ({ bookings, scenario }) => {
  scenario.response = await bookings.remove(scenario.bookingId!)
})

Then('the response status is {int}', async ({ scenario }, status: number) => {
  expect(scenario.response!.status()).toBe(status)
})

Then(
  'the booking is for {string} from {string} to {string}',
  async ({ scenario }, name: string, checkin: string, checkout: string) => {
    const { firstname, lastname, bookingdates } = bookingFor(name, checkin, checkout)
    expect(await scenario.response!.json()).toMatchObject({ firstname, lastname, bookingdates })
  }
)

Then("the booking's total price is {int}", async ({ bookings, scenario }, price: number) => {
  const response = await bookings.get(scenario.bookingId!)
  expect((await response.json()).totalprice).toBe(price)
})

Then('reading the booking answers {int}', async ({ bookings, scenario }, status: number) => {
  expect((await bookings.get(scenario.bookingId!)).status()).toBe(status)
})
