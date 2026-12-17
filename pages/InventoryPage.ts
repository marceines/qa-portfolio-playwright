import { expect, Locator, Page } from '@playwright/test'
import { parsePrices } from './prices'

// The products page, shown after signing in.
export class InventoryPage {
  readonly cartBadge: Locator

  constructor(private readonly page: Page) {
    this.cartBadge = page.getByTestId('shopping-cart-badge')
  }

  async expectLoaded() {
    await expect(this.page.getByTestId('title')).toHaveText('Products')
  }

  async add(product: string) {
    const item = this.page.getByTestId('inventory-item').filter({ hasText: product })
    await item.getByRole('button', { name: 'Add to cart' }).click()
  }

  async sortBy(label: string) {
    await this.page.getByTestId('product-sort-container').selectOption({ label })
  }

  async prices() {
    return parsePrices(await this.page.getByTestId('inventory-item-price').allTextContents())
  }

  async openCart() {
    await this.page.getByTestId('shopping-cart-link').click()
  }
}
