const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    // Selectores habituales del tema estándar de OpenCart.
    // Si tu tema usa otros atributos, actualízalos aquí y no en los tests.
    this.logo = page.locator('#logo');
    this.searchInput = page.locator('input[name="search"]');
    this.searchButton = page.locator('#search button[type="button"], #search button');
    this.navigation = page.locator('#menu');
    this.cartLink = page.locator('#header-cart');
  }

  async open() {
    await this.goto('/');
  }

  async searchFor(term) {
    await this.searchInput.fill(term);
    await this.searchButton.first().click();
  }

  async isLogoVisible() {
    return this.logo.isVisible();
  }
}

module.exports = { HomePage };
