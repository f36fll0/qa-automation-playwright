const { test, expect } = require('@playwright/test');
const testData = require('../../fixtures/test-data.json');
const { routes } = require('../../utils/routes');
const { HomePage } = require('../../pages/HomePage');
const { SearchResultsPage } = require('../../pages/SearchResultsPage');
const { ProductPage } = require('../../pages/ProductPage');
const { CartPage } = require('../../pages/CartPage');

// Estos tests asumen una instalación OpenCart con el tema estándar y el catálogo demo.
// Si el catálogo está vacío, cambia el término/producto de los fixtures por uno existente.
test.describe('OpenCart - UI / E2E storefront', () => {
  test('01 - carga la página principal', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(page.locator('body')).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
  });

  test('02 - muestra el logotipo de la tienda', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(home.logo).toBeVisible();
  });

  test('03 - muestra el campo de búsqueda', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(home.searchInput).toBeVisible();
  });

  test('04 - permite escribir un término de búsqueda', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.searchInput.fill(testData.searchTerms.knownProduct);
    await expect(home.searchInput).toHaveValue(testData.searchTerms.knownProduct);
  });

  test('05 - ejecuta una búsqueda desde la página principal', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.searchFor(testData.searchTerms.knownProduct);
    await expect(page).toHaveURL(/route=product\/search/);
  });

  test('06 - muestra un encabezado en resultados de búsqueda', async ({ page }) => {
    await page.goto(routes.search(testData.searchTerms.knownProduct));
    const results = new SearchResultsPage(page);
    await expect(results.heading).toBeVisible();
  });

  test('07 - muestra productos cuando el término existe', async ({ page }) => {
    await page.goto(routes.search(testData.searchTerms.knownProduct));
    const results = new SearchResultsPage(page);
    await expect.poll(() => results.getProductCount()).toBeGreaterThan(0);
  });

  test('08 - permite buscar por un término parcial', async ({ page }) => {
    await page.goto(routes.search(testData.searchTerms.partialProduct));
    await expect(page.locator('#content')).toBeVisible();
  });

  test('09 - muestra el menú principal', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(home.navigation).toBeVisible();
  });

  test('10 - muestra el acceso al carrito en la cabecera', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(home.cartLink).toBeVisible();
  });

  test('11 - abre la página de login', async ({ page }) => {
    await page.goto(routes.login);
    await expect(page).toHaveURL(/route=account\/login/);
    await expect(page.locator('#content')).toBeVisible();
  });

  test('12 - muestra el campo de email en login', async ({ page }) => {
    await page.goto(routes.login);
    await expect(page.locator('#input-email')).toBeVisible();
  });

  test('13 - muestra el campo de contraseña en login', async ({ page }) => {
    await page.goto(routes.login);
    await expect(page.locator('#input-password')).toBeVisible();
  });

  test('14 - muestra el botón de continuar en login', async ({ page }) => {
    await page.goto(routes.login);
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('15 - abre la página de registro', async ({ page }) => {
    await page.goto(routes.register);
    await expect(page).toHaveURL(/route=account\/register/);
    await expect(page.locator('#content')).toBeVisible();
  });

  test('16 - muestra los campos principales del registro', async ({ page }) => {
    await page.goto(routes.register);
    await expect(page.locator('#input-firstname')).toBeVisible();
    await expect(page.locator('#input-lastname')).toBeVisible();
    await expect(page.locator('#input-email')).toBeVisible();
  });

  test('17 - abre el carrito directamente', async ({ page }) => {
    const cart = new CartPage(page);
    await cart.open();
    await expect(page).toHaveURL(/route=checkout\/cart/);
    await expect(page.locator('#content')).toBeVisible();
  });

  test('18 - muestra contenido o estado vacío en el carrito', async ({ page }) => {
    const cart = new CartPage(page);
    await cart.open();
    // Un carrito nuevo puede estar vacío; verificamos que el área principal se haya renderizado.
    await expect(page.locator('#content')).toBeVisible();
    await expect(page.locator('#content')).not.toBeEmpty();
  });
});
