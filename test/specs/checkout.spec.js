const { Builder, By } = require('selenium-webdriver');
const { expect } = require('chai');

const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productPage');
const CheckoutPage = require('../pages/checkoutPage');

describe('Checkout Test', function () {
  this.timeout(60000);

  let driver;
  let loginPage;
  let productsPage;
  let checkoutPage;

  beforeEach(async function () {
    driver = await new Builder()
      .forBrowser('chrome')
      .build();

    loginPage = new LoginPage(driver);
    productsPage = new ProductsPage(driver);
    checkoutPage = new CheckoutPage(driver);

    await loginPage.open();
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('User can checkout product successfully', async function () {

  // Login
  await loginPage.login(
    'standard_user',
    'secret_sauce'
  );

  // Add product
  await productsPage.addBackpack();

  // Klik icon cart
  await productsPage.clickCart();

  // Tunggu sampai masuk ke halaman cart
  await driver.sleep(1000);
  console.log(
    'URL setelah klik cart:',
    await driver.getCurrentUrl()
  );

  // Klik tombol checkout
  await checkoutPage.clickCheckout();

  // Tunggu sampai masuk ke halaman checkout information
  await driver.sleep(1000);
  console.log(
    'URL setelah checkout:',
    await driver.getCurrentUrl()
  );

  // Isi data checkout
  await checkoutPage.fillInformation(
    'Khusnul',
    'Khotimah',
    '45211'
  );

  // Continue
  await checkoutPage.clickContinue();

  // Assertion
  const title =
    await checkoutPage.getOverviewTitle();

  expect(title).to.equal('Checkout: Overview');
});
});