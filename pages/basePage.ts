import { expect, Locator, Page } from "@playwright/test";

export class BasePage {
  readonly page: Page;
  readonly baseURL: string;
  readonly registerBtn: Locator;
  readonly registeredEmail: Locator;
  readonly digitalDownloadsBtn: Locator;
  readonly shoppingCartBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.baseURL = "https://demowebshop.tricentis.com";
    this.registerBtn = this.page.locator("a.ico-register");
    this.registeredEmail = this.page.locator(".header-links .account");
    this.digitalDownloadsBtn = this.page
      .locator(".top-menu")
      .getByRole("link", { name: "Digital downloads" });
    this.shoppingCartBtn = this.page.locator("#topcartlink");
  }

  async goToBasePage() {
    await this.page.goto(this.baseURL);
  }

  async validateBasePageOpen() {
    await expect(this.registerBtn).toBeVisible();
  }

  async clickOnRegister() {
    await this.registerBtn.click();
  }

  async validateRegistration(email: string) {
    await expect(this.registeredEmail).toBeVisible();
    expect((await this.registeredEmail.innerText()).toString()).toBe(email);
  }

  async clickDigitalDownloads() {
    await this.digitalDownloadsBtn.click();
  }

  async clickShoppingCart() {
    await this.shoppingCartBtn.click();
  }
}
