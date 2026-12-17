# QA Automation – OpenCart with Playwright

Framework de automatización de pruebas para OpenCart utilizando **Playwright y JavaScript**.

## Alcance

El proyecto contiene una base de trabajo con **26 escenarios**:

- 18 pruebas UI/E2E: home, navegación, búsqueda, catálogo, producto, carrito y formularios.
- 8 pruebas API: disponibilidad de la aplicación, home, búsqueda y consulta de productos.
- Page Object Model (POM).
- Fixtures para datos reutilizables.
- Configuración de informes HTML, capturas, vídeo y trazas.
- Docker para ejecutar los tests en un contenedor Playwright.
- GitHub Actions para integración continua.

> Importante: es una plantilla de automatización preparada para adaptarse a una instalación concreta de OpenCart. Los selectores y las rutas de API pueden variar entre versiones, temas y datos instalados. No se afirma que los 26 tests hayan sido ejecutados contra tu instancia. Hay que configurar `BASE_URL`, revisar los selectores y validar los endpoints en tu OpenCart 4.1.0.3.

## Requisitos

- Node.js 20 o superior.
- OpenCart 4.1.0.3 instalado y accesible.
- npm.
- Docker (opcional, para ejecutar los tests en contenedor).

## Instalación local

```bash
npm install
npx playwright install chromium
```

Copia `.env.example` a `.env` y ajusta `BASE_URL`:

```bash
# Windows PowerShell
Copy-Item .env.example .env
```

Ejecuta los tests:

```bash
npm test
npm run test:ui
npm run test:api
```

Abre el informe:

```bash
npm run report
```

## Estructura

```text
opencart-playwright-automation/
├── .github/workflows/playwright.yml
├── docker/
│   └── Dockerfile
├── fixtures/
│   └── test-data.json
├── pages/
│   ├── BasePage.js
│   ├── HomePage.js
│   ├── SearchResultsPage.js
│   ├── ProductPage.js
│   └── CartPage.js
├── tests/
│   ├── api/
│   │   └── catalog.api.spec.js
│   └── ui/
│       └── storefront.spec.js
├── utils/
│   └── routes.js
├── .env.example
├── .gitignore
├── package.json
└── playwright.config.js
```

## Diseño del framework

### Page Object Model

Cada Page Object agrupa localizadores y acciones de una página. Los tests describen el comportamiento esperado y delegan las interacciones en esos objetos.

### Fixtures

Los datos de prueba se mantienen fuera de los tests. Cambiar el nombre de un producto o los datos de búsqueda no requiere reescribir los casos.

### API Testing

Las pruebas API usan `request` de Playwright. Los endpoints de catálogo de OpenCart suelen exponerse mediante `index.php?route=...`; comprueba las rutas exactas de tu instalación antes de ampliar las pruebas.

### Evidencias

Playwright conserva trazas, capturas y vídeos cuando falla un test. El informe HTML se genera en `playwright-report/`.

## Docker

El Dockerfile utiliza la imagen oficial de Playwright, que incluye los navegadores y dependencias del sistema. Se pasa `BASE_URL` como variable para apuntar a la instancia OpenCart accesible desde el contenedor.

```bash
docker build -t opencart-playwright -f docker/Dockerfile .
docker run --rm \
  -e BASE_URL=http://host.docker.internal \
  -e API_URL=http://host.docker.internal \
  opencart-playwright
```

En Linux puede ser necesario añadir `--add-host=host.docker.internal:host-gateway`. Si OpenCart también se ejecuta en Docker, conecta ambos servicios a una red Docker común y utiliza el nombre del servicio como host.

## CI/CD

GitHub Actions ejecuta los tests en cada `push` y `pull_request` a `main` o `clean-code`, y permite ejecución manual. Configura `BASE_URL` como variable de repositorio o adapta el workflow para levantar tu entorno OpenCart antes de ejecutar la suite.

## Próximos pasos recomendados

1. Configurar la URL de OpenCart 4.1.0.3.
2. Confirmar selectores con el inspector de Playwright.
3. Crear una cuenta de pruebas dedicada y añadir credenciales como GitHub Secrets si fueran necesarias en CI.
4. Ajustar los endpoints API a las rutas reales de la instalación.
5. Ejecutar la suite y guardar evidencias reales antes de publicar el repositorio como proyecto terminado.
