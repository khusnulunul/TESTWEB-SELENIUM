const { Builder, By } = require('selenium-webdriver');
const { expect } = require ('chai');

const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productsPage');

describe('SauceDemo Login Tests', function () {
  this.timeout(60000);

  let driver;
  let loginPage;
  let productsPage;

  beforeEach(async function () {
    driver = await new Builder()
      .forBrowser('chrome')
      .build();

    loginPage = new LoginPage(driver);
    productsPage = new ProductsPage(driver);

    await loginPage.open();
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Login Success', async function () {
    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    const title =
      await productsPage.getProductsTitle();

    expect(title).to.equal('Products');
  });

  it('Invalid Username', async function () {
    await loginPage.login(
      'invalid_user',
      'secret_sauce'
    );

    const error =
      await loginPage.getErrorMessage();

    expect(error)
      .to.include(
        'Username and password do not match'
      );
  });

  it('Wrong Password', async function () {
    await loginPage.login(
      'standard_user',
      'wrong_password'
    );

    const error =
      await loginPage.getErrorMessage();

    expect(error)
      .to.include(
        'Username and password do not match'
      );
  });

  it('Locked Out User', async function () {
    await loginPage.login(
      'locked_out_user',
      'secret_sauce'
    );

    const error =
      await loginPage.getErrorMessage();

    expect(error)
      .to.include(
        'Sorry, this user has been locked out.'
      );
  });
});