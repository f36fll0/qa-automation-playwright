const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartTable = page.locator('#content .table-responsive table');
    this.cartRows = page.locator('#content .table-responsive tbody tr');
    this.emptyCartMessage = page.locator('#content p');
  }

  async open() {
    await this.goto('/index.php?route=checkout/cart');
  }

  async getItemCount() {
    return this.cartRows.count();
  }
}

module.exports = { CartPage };
