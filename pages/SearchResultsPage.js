const { BasePage } = require('./BasePage');

class SearchResultsPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.locator('#content h1');
    this.productCards = page.locator('.product-thumb');
    this.noResultsMessage = page.locator('#content');
  }

  async getProductCount() {
    return this.productCards.count();
  }

  async hasResults() {
    return (await this.getProductCount()) > 0;
  }
}

module.exports = { SearchResultsPage };
