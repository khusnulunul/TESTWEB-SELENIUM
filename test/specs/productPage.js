const { By } = require('selenium-webdriver');

class ProductsPage {
  constructor(driver) {
    this.driver = driver;
  }

  async addBackpack() {
    await this.driver
      .findElement(By.id('add-to-cart-sauce-labs-backpack'))
      .click();
  }

  async getCartBadge() {
    return await this.driver
      .findElement(By.className('shopping_cart_badge'))
      .getText();
  }

  async clickCart() {
    await this.driver
      .findElement(By.className('shopping_cart_link'))
      .click();
  }
}

module.exports = ProductsPage;