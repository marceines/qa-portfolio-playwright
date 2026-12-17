import { Locator, Page } from '@playwright/test'
import { parsePrices } from './prices'

// The cart, the shopper's information form, the order summary and the confirmation.
export class CheckoutPage {
  readonly itemNames: Locator
  readonly itemTotal: Locator
  readonly confirmation: Locator

  constructor(private readonly page: Page) {
    this.itemNames = page.getByTestId('inventory-item-name')
    this.itemTotal = page.getByTestId('subtotal-label')
    this.confirmation = page.getByTestId('complete-header')
  }

  async start(firstName: string, lastName: string, postalCode: string) {
    await this.page.getByTestId('checkout').click()
    await this.page.getByTestId('firstName').fill(firstName)
    await this.page.getByTestId('lastName').fill(lastName)
    await this.page.getByTestId('postalCode').fill(postalCode)
    await this.page.getByTestId('continue').click()
  }

  async itemPrices() {
    return parsePrices(await this.page.getByTestId('inventory-item-price').allTextContents())
  }

  async finish() {
    await this.page.getByTestId('finish').click()
  }
}
