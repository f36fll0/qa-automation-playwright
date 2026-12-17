// Centralizamos las rutas más utilizadas para no repetir cadenas en los tests.
const routes = {
  home: '/',
  search: (term) => `/index.php?route=product/search&search=${encodeURIComponent(term)}`,
  product: (productId) => `/index.php?route=product/product&product_id=${productId}`,
  cart: '/index.php?route=checkout/cart',
  login: '/index.php?route=account/login',
  register: '/index.php?route=account/register'
};

module.exports = { routes };
