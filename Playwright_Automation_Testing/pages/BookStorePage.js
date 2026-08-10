const fs = require('fs');
const path = require('path');
const { expect } = require('@playwright/test');
const locators = require('../locators/BookStorePageLocators');

class BookStorePage {
  constructor(page) {
    this.page = page;
  }

  async searchBook(bookName) {
    const bookStoreSearchBox = this.page.locator(locators.bookStoreSearchBox);
    await expect(bookStoreSearchBox).toBeVisible();
    await bookStoreSearchBox.fill(bookName);
    await this.page.screenshot({ path: 'screenshots/search_book.png', fullPage: true })
  }

  async verifyBookDetails(bookName) {
    const bookTitle = this.page.locator(locators.bookTitle);
    await expect(bookTitle).toBeVisible();

    let actualBookTitle = await bookTitle.textContent();

    expect(actualBookTitle).toBe(bookName);
    await this.page.screenshot({ path: 'screenshots/book_details.png', fullPage: true })

    const bookAuthor = this.page.locator(locators.bookAuthor);
    await expect(bookTitle).toBeVisible();

    const bookPublisher = this.page.locator(locators.bookPublisher);
    await expect(bookTitle).toBeVisible();
  }

  async printBookDetails() {
    const bookTitleLocator = this.page.locator(locators.bookTitle);
    await expect(bookTitleLocator).toBeVisible();
    const actualBookTitle = (await bookTitleLocator.textContent()).trim();
    console.log('Book Title: ', actualBookTitle);

    const bookAuthorLocator = this.page.locator(locators.bookAuthor);
    await expect(bookAuthorLocator).toBeVisible();
    const actualBookAuthor = (await bookAuthorLocator.textContent()).trim();
    console.log('Book Author: ', actualBookAuthor);

    const bookPublisherLocator = this.page.locator(locators.bookPublisher);
    await expect(bookPublisherLocator).toBeVisible();
    const actualBookPublisher = (await bookPublisherLocator.textContent()).trim();
    console.log('Book Publisher: ', actualBookPublisher);

    const logDir = path.join(process.cwd(), 'logs');
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }

    const logFilePath = path.join(logDir, 'bookDetails.log');
    const logContent =
      `Title: ${actualBookTitle}\n` +
      `Author: ${actualBookAuthor}\n` +
      `Publisher: ${actualBookPublisher}\n` +
      `Logged at: ${new Date().toISOString()}\n` +
      `----------------------------------------\n`;

    fs.appendFileSync(logFilePath, logContent, { encoding: 'utf-8' });
    console.log(`Book details logged to: ${logFilePath}`);
  }


}

module.exports = { BookStorePage };