import { expect, Locator, Page } from "@playwright/test";

export class ShoppingCartPage {
  readonly page: Page;
  readonly productInCart: Locator;
  readonly shoppingCartPageTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productInCart = this.page.locator(".product-name");
    this.shoppingCartPageTitle = this.page.locator(".page-title");
  }

  async validateShoppingPageLoaded() {
    await expect(this.shoppingCartPageTitle).toBeVisible();
  }

  async validateNameOfProduct(productName: string) {
    expect((await this.productInCart.innerText()).toString()).toBe(productName);
  }
}
