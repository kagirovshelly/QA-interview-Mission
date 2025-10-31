import { expect, Locator, Page } from "@playwright/test";

export class ProductsPage {
  readonly page: Page;
  readonly listOfProductsAddToCartBtns: Locator;
  readonly listofProductsNames: Locator;
  readonly successPopUp: Locator;

  constructor(page: Page) {
    this.page = page;
    this.listOfProductsAddToCartBtns = this.page.locator(
      ".product-box-add-to-cart-button"
    );
    this.listofProductsNames = this.page.locator(".product-title");
    this.successPopUp = this.page.locator(".bar-notification.success");
  }

  async getRandomIndexFromList() {
    return Math.floor(
      Math.random() * (await this.listOfProductsAddToCartBtns.count())
    );
  }

  async clickRandomProduct(randomIndex: number) {
    await this.listOfProductsAddToCartBtns.nth(randomIndex).click();
  }

  async validateAddingSuccess() {
    await expect(this.successPopUp).toBeVisible();
  }

  async getRandomProductName(randomIndex: number) {
    return (
      await this.listofProductsNames.nth(randomIndex).innerText()
    ).toString();
  }
}
