const { Builder } = require('selenium-webdriver');
const { expect } = require('chai');

const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productPage');
const ScreenshotPage = require('../pages/screenshotPage');

describe('Add To Cart Test', function () {
  this.timeout(60000);

  let driver;
  let loginPage;
  let productsPage;
  let screenshotPage;

  beforeEach(async function () {
    driver = await new Builder()
      .forBrowser('chrome')
      .build();

    loginPage = new LoginPage(driver);
    productsPage = new ProductsPage(driver);
    screenshotPage = new ScreenshotPage(driver);

    await loginPage.open();
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('User can add product to cart', async function () {
    // login
    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    // add product
    await productsPage.addBackpack();

    // assertion
    const badge =
      await productsPage.getCartBadge();

    expect(badge).to.equal('1');

    await screenshotPage.takeScreenshot(
  './test/screenshots/current/addToCart.png'
);
  });
});