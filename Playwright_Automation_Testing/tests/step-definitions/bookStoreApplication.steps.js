const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const { HomePage } = require('../../pages/HomePage');
const { LoginPage } = require('../../pages/LoginPage');
const { BookStorePage } = require('../../pages/BookStorePage');

Given('navigate to the demoqa home page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.goto();
});

When('click on Book Store Application card', async function () {
  this.homePage = new HomePage(this.page);
  await this.homePage.clickBookStoreApplication();
});

Then('search for the book {string}', async function (bookName) {
  this.bookStorePage = new BookStorePage(this.page);
  await this.bookStorePage.searchBook(bookName);
});

Then('verify book details are displayed {string}', async function (bookName) {
  await this.bookStorePage.verifyBookDetails(bookName);
});

Then('Print Title, Author and Publisher into a file', async function () {
  await this.bookStorePage.printBookDetails();
});