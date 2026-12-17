import { expect } from '@playwright/test'
import { Given, Then, When } from './fixtures'

// Sauce Demo's demo password is public; set SAUCE_PASSWORD to use another.
const password = process.env.SAUCE_PASSWORD ?? 'secret_sauce'

Given('I am on the sign-in page', async ({ loginPage }) => {
  await loginPage.open()
})

Given('I am signed in as {string}', async ({ loginPage, inventoryPage }, username: string) => {
  await loginPage.open()
  await loginPage.signIn(username, password)
  await inventoryPage.expectLoaded()
})

When('I sign in as {string}', async ({ loginPage }, username: string) => {
  await loginPage.signIn(username, password)
})

When(
  'I sign in with username {string} and password {string}',
  async ({ loginPage }, username: string, typed: string) => {
    await loginPage.signIn(username, typed)
  }
)

Then('I see the products page', async ({ inventoryPage }) => {
  await inventoryPage.expectLoaded()
})

// Sign-in and checkout show their errors in the same element.
Then('I see the error {string}', async ({ page }, error: string) => {
  await expect(page.getByTestId('error')).toContainText(error)
})

When('I add {string} to the cart', async ({ inventoryPage }, product: string) => {
  await inventoryPage.add(product)
})

Then('the cart badge shows {int}', async ({ inventoryPage }, count: number) => {
  await expect(inventoryPage.cartBadge).toHaveText(String(count))
})

When(
  'I check out as {string} {string} with postal code {string}',
  async ({ inventoryPage, checkoutPage }, firstName: string, lastName: string, postalCode: string) => {
    await inventoryPage.openCart()
    await checkoutPage.start(firstName, lastName, postalCode)
  }
)

Then('the order summary lists {string} and {string}', async ({ checkoutPage }, first: string, second: string) => {
  await expect(checkoutPage.itemNames).toHaveText([first, second])
})

Then('the item total is the sum of their prices', async ({ checkoutPage }) => {
  const sum = (await checkoutPage.itemPrices()).reduce((total, price) => total + price, 0)
  await expect(checkoutPage.itemTotal).toHaveText(`Item total: $${sum.toFixed(2)}`)
})

When('I finish the order', async ({ checkoutPage }) => {
  await checkoutPage.finish()
})

Then('the order is confirmed with {string}', async ({ checkoutPage }, message: string) => {
  await expect(checkoutPage.confirmation).toHaveText(message)
})

When('I sort the products by {string}', async ({ inventoryPage }, label: string) => {
  await inventoryPage.sortBy(label)
})

Then('the product prices are in ascending order', async ({ inventoryPage }) => {
  const prices = await inventoryPage.prices()
  expect(prices.length).toBeGreaterThan(1)
  expect(prices).toEqual([...prices].sort((a, b) => a - b))
})
