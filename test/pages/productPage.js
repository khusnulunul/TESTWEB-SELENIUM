const { By } = require('selenium-webdriver');
const PRODUCTS_LOCATORS = require('../locators/productPage.locator');

class ProductsPage {
  constructor(driver) {
    this.driver = driver;
  }

  async addBackpack() {
    await this.driver
      .findElement(By.id(
        PRODUCTS_LOCATORS.selectors.addBackpackButton.value
      ))
      .click();
  }

  async getCartBadge() {
    return await this.driver
      .findElement(By.className(
        PRODUCTS_LOCATORS.selectors.shoppingCartBadge.value
      ))
      .getText();
  }

  async clickCart() {
    await this.driver
      .findElement(By.className(
        PRODUCTS_LOCATORS.selectors.shoppingCartButton.value
      ))
      .click();
  }

  async getProductsTitle() {
    return await this.driver
      .findElement(By.className(
        PRODUCTS_LOCATORS.selectors.productsTitle.value
      ))
      .getText();
  }
}

module.exports = ProductsPage;