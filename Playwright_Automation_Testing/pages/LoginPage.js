class LoginPage {
  constructor(page) {
    this.page = page;
    this.url = process.env.BASE_URL;
  }

  async goto() {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.screenshot({ path: 'screenshots/URL_loaded.png', fullPage: true })
  }
}

module.exports = { LoginPage };