import { expect, Locator, Page } from "@playwright/test";

export class RegisterPage {
  readonly page: Page;
  readonly registerTitle: Locator;
  readonly genderCheckBox: Locator;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly confirmPassField: Locator;
  readonly registerBtn: Locator;
  readonly continueBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registerTitle = this.page.locator(".page-title h1");
    this.genderCheckBox = this.page.locator("#gender-female");
    this.firstNameField = this.page.locator("#FirstName");
    this.lastNameField = this.page.locator("#LastName");
    this.emailField = this.page.locator("#Email");
    this.passwordField = this.page.locator("#Password");
    this.confirmPassField = this.page.locator("#ConfirmPassword");
    this.registerBtn = this.page.locator("#register-button");
    this.continueBtn = this.page.locator(".register-continue-button");
  }

  async validateRegisterPage() {
    await expect(this.registerTitle).toBeVisible();
  }

  async clickGenderCheckBox() {
    await this.genderCheckBox.click();
  }

  async fillFirstName(firstName: string) {
    await this.firstNameField.fill(firstName);
  }

  async fillLastName(lastName: string) {
    await this.lastNameField.fill(lastName);
  }

  async fillEmail(email: string) {
    await this.emailField.fill(email);
  }

  async fillPassword(password: string) {
    await this.passwordField.fill(password);
  }

  async fillConfirmPass(password: string) {
    await this.confirmPassField.fill(password);
  }

  async clickRegisterBtn() {
    await this.registerBtn.click();
  }

  async clickContinueBtn() {
    await expect(this.continueBtn).toBeVisible();
    await this.continueBtn.click();
  }

  async generateEmail() {
    const randomStr = Math.random().toString(36).substring(2, 10);
    return `testuser${randomStr}@example.com`;
  }
}
