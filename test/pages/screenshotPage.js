const fs = require('fs');

class ScreenshotPage {
  constructor(driver) {
    this.driver = driver;
  }

  async takeScreenshot(filePath) {
    const image = await this.driver.takeScreenshot();

    fs.writeFileSync(
      filePath,
      image,
      'base64'
    );
  }
}

module.exports = ScreenshotPage;