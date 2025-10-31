import { test, expect } from "@playwright/test";
import { BasePage } from "../pages/basePage";
import { RegisterPage } from "../pages/registerPage";
import { ProductsPage } from "../pages/productsPage";
import { ShoppingCartPage } from "../pages/shoppingCartPage";

test("Register and Add item to cart", async ({ page }) => {
  const firstName = "shelly";
  const lastName = "kagirov";
  const password = "shlaka";
  const basePage = new BasePage(page);
  const registerPage = new RegisterPage(page);
  const productsPage = new ProductsPage(page);
  const shoppingCartPage = new ShoppingCartPage(page);

  // Open url
  await basePage.goToBasePage();
  await basePage.validateBasePageOpen();

  // Register
  await basePage.clickOnRegister();
  await registerPage.validateRegisterPage();
  await registerPage.clickGenderCheckBox();
  await registerPage.fillFirstName(firstName);
  await registerPage.fillLastName(lastName);
  const email = await registerPage.generateEmail();
  await registerPage.fillEmail(email);
  await registerPage.fillPassword(password);
  await registerPage.fillConfirmPass(password);
  await registerPage.clickRegisterBtn();
  await registerPage.clickContinueBtn();
  await basePage.validateRegistration(email);

  // Add item to cart
  await basePage.clickDigitalDownloads();
  const randomIndex = (await productsPage.getRandomIndexFromList()).valueOf();
  const randomProductName = await productsPage.getRandomProductName(
    randomIndex
  );
  await productsPage.clickRandomProduct(randomIndex);
  await productsPage.validateAddingSuccess();

  // Validate in shopping cart
  await basePage.clickShoppingCart();
  await shoppingCartPage.validateShoppingPageLoaded();
  await shoppingCartPage.validateNameOfProduct(randomProductName);
});
