const { expect } = require('@playwright/test');
const locators = require('../locators/HomePageLocators');

class HomePage {
  constructor(page) {
    this.page = page;
  }

  async clickBookStoreApplication() {
    await this.page.screenshot({ path: 'screenshots/dashboard.png', fullPage: true })

    const bookStoreCard = this.page.locator(locators.bookStoreCard);
    await expect(bookStoreCard).toBeVisible();
    await bookStoreCard.click();
    await this.page.screenshot({ path: 'screenshots/bookstoreapplication_page.png', fullPage: true })
  }
}

module.exports = { HomePage };