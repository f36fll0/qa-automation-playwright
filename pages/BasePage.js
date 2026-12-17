class BasePage {
  constructor(page) {
    this.page = page;
  }

  // Navega usando baseURL, definida en playwright.config.js.
  async goto(path = '/') {
    await this.page.goto(path);
  }

  // Devuelve el título para que cada test pueda comprobarlo.
  async getTitle() {
    return this.page.title();
  }
}

module.exports = { BasePage };
