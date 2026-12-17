const { BasePage } = require('./BasePage');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.locator('#content h1');
    this.price = page.locator('.price');
    this.quantity = page.locator('#input-quantity');
    this.addToCartButton = page.locator('#button-cart');
    this.descriptionTab = page.locator('#tab-description');
    this.alerts = page.locator('.alert');
  }

  async getProductName() {
    return (await this.heading.textContent())?.trim();
  }

  async addToCart(quantity = '1') {
    await this.quantity.fill(String(quantity));
    await this.addToCartButton.click();
  }
}

module.exports = { ProductPage };
