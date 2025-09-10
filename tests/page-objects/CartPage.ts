import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly removeButtons: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly itemQuantities: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.removeButtons = page.locator('button[data-test*="remove"]');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.itemQuantities = page.locator('.cart_quantity');
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async removeItemByIndex(index: number) {
    await this.removeButtons.nth(index).click();
  }

  async removeItemByName(itemName: string) {
    const cartItem = this.cartItems.filter({ hasText: itemName });
    await cartItem.locator('button[data-test*="remove"]').click();
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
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

  async isCartEmpty(): Promise<boolean> {
    return await this.cartItems.count() === 0;
  }
}
