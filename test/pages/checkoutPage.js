const { By, until} = require('selenium-webdriver');
const CHECKOUT_LOCATORS = require('../locators/checkoutPage.locator');

class CheckoutPage {
  constructor(driver) {
    this.driver = driver;
  }

  async clickCart() {
    await this.driver.findElement
    (By.className('shopping_cart_link'))
  }

  async clickCheckout() {
  const checkoutBtn = await this.driver.wait(
    until.elementLocated(By.id('checkout')),
    5000
  );

  await checkoutBtn.click();
}


  async fillInformation(firstName, lastName, postalCode) {
    await this.driver
      .findElement(By.id(
        CHECKOUT_LOCATORS.selectors.firstNameInput.value
      ))
      .sendKeys(firstName);

    await this.driver
      .findElement(By.id(
        CHECKOUT_LOCATORS.selectors.lastNameInput.value
      ))
      .sendKeys(lastName);

    await this.driver
      .findElement(By.id(
        CHECKOUT_LOCATORS.selectors.postalCodeInput.value
      ))
      .sendKeys(postalCode);
  }

  async clickContinue() {
    await this.driver
      .findElement(By.id(
        CHECKOUT_LOCATORS.selectors.continueButton.value
      ))
      .click();
  }

  async getOverviewTitle() {
    return await this.driver
      .findElement(By.className(
        CHECKOUT_LOCATORS.selectors.overviewTitle.value
      ))
      .getText();
  }
}

module.exports = CheckoutPage;