// Configuración central de Playwright.
// Los tests toman la URL desde .env para poder cambiar de entorno sin tocar el código.
require('dotenv').config();
const { defineConfig, devices } = require('@playwright/test');

const baseURL = process.env.BASE_URL || 'http://localhost';

module.exports = defineConfig({
  testDir: './tests',
  // Un test puede ejecutarse en paralelo con otros si no comparte datos mutables.
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],
  // El servidor OpenCart se levanta por separado (localmente o mediante Docker).
  // Así evitamos acoplar los tests a una instalación concreta de OpenCart.
  timeout: 30000
});
