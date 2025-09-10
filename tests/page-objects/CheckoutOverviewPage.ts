import { Page, Locator } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly itemQuantities: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.itemQuantities = page.locator('.cart_quantity');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async cancelOrder() {
    await this.cancelButton.click();
  }

  async getItemNames(): Promise<string[]> {
    return await this.itemNames.allTextContents();
  }

  async getItemPrices(): Promise<string[]> {
    return await this.itemPrices.allTextContents();
  }

  async getItemQuantities(): Promise<string[]> {
    return await this.itemQuantities.allTextContents();
  }

  async getSubtotal(): Promise<string> {
    return await this.subtotalLabel.textContent() || '';
  }

  async getTax(): Promise<string> {
    return await this.taxLabel.textContent() || '';
  }

  async getTotal(): Promise<string> {
    return await this.totalLabel.textContent() || '';
  }

  async getItemCount(): Promise<number> {
    return await this.itemNames.count();
  }
}
