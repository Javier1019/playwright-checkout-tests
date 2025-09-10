import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productItems: Locator;
  readonly addToCartButtons: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productItems = page.locator('.inventory_item');
    this.addToCartButtons = page.locator('button[data-test*="add-to-cart"]');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  async addProductToCartByIndex(index: number) {
    await this.addToCartButtons.nth(index).click();
  }

  async addProductToCartByName(productName: string) {
    const productItem = this.productItems.filter({ hasText: productName });
    await productItem.locator('button[data-test*="add-to-cart"]').click();
  }

  async getCartItemCount(): Promise<number> {
    const badgeText = await this.cartBadge.textContent();
    return badgeText ? parseInt(badgeText) : 0;
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async sortProducts(sortOption: string) {
    await this.sortDropdown.selectOption(sortOption);
  }

  async getProductNames(): Promise<string[]> {
    const names = await this.productNames.allTextContents();
    return names;
  }

  async getProductPrices(): Promise<string[]> {
    const prices = await this.productPrices.allTextContents();
    return prices;
  }

  async getProductCount(): Promise<number> {
    return await this.productItems.count();
  }
}
