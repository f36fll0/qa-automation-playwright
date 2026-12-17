const { test, expect } = require('@playwright/test');
const testData = require('../../fixtures/test-data.json');

// Pruebas API básicas de rutas públicas de OpenCart.
// La respuesta HTML puede variar por versión/tema; se comprueba estado y contenido general.
test.describe('OpenCart - API / HTTP checks', () => {
  test('19 - responde a la ruta principal', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/`);
    expect(response.status()).toBe(200);
  });

  test('20 - devuelve HTML en la página principal', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/`);
    const body = await response.text();
    expect(response.headers()['content-type']).toContain('text/html');
    expect(body.toLowerCase()).toContain('<html');
  });

  test('21 - responde a la ruta de búsqueda', async ({ request, baseURL }) => {
    const url = `${baseURL}/index.php?route=product/search&search=${encodeURIComponent(testData.searchTerms.knownProduct)}`;
    const response = await request.get(url);
    expect(response.status()).toBe(200);
  });

  test('22 - la búsqueda devuelve una página HTML', async ({ request, baseURL }) => {
    const url = `${baseURL}/index.php?route=product/search&search=${encodeURIComponent(testData.searchTerms.knownProduct)}`;
    const response = await request.get(url);
    const body = await response.text();
    expect(body.toLowerCase()).toContain('<html');
  });

  test('23 - responde a la página de login', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/index.php?route=account/login`);
    expect(response.status()).toBe(200);
  });

  test('24 - responde a la página de registro', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/index.php?route=account/register`);
    expect(response.status()).toBe(200);
  });

  test('25 - responde a la página del carrito', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/index.php?route=checkout/cart`);
    expect(response.status()).toBe(200);
  });

  test('26 - las páginas públicas incluyen una estructura HTML', async ({ request, baseURL }) => {
    const paths = [
      '/',
      '/index.php?route=account/login',
      '/index.php?route=account/register',
      '/index.php?route=checkout/cart'
    ];

    for (const path of paths) {
      const response = await request.get(`${baseURL}${path}`);
      const body = await response.text();
      expect(response.status(), `HTTP status for ${path}`).toBe(200);
      expect(body.toLowerCase(), `HTML document for ${path}`).toContain('<html');
    }
  });
});
