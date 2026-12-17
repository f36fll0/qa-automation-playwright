# QA Automation -- OpenCart with Playwright

Framework de automatización de pruebas para **OpenCart 4.1.0.3**
utilizando **Playwright, JavaScript, Docker y GitHub Actions**.

El proyecto incluye pruebas de interfaz (UI/E2E) y API, una arquitectura
basada en Page Object Model (POM), datos de prueba reutilizables y un
pipeline de integración continua que prepara automáticamente OpenCart y
MySQL mediante Docker Compose.

## Contenido

-   **26 escenarios de prueba como base del framework**:
    -   18 pruebas UI/E2E: home, navegación, búsqueda, catálogo,
        producto, carrito y formularios.
    -   8 pruebas API: disponibilidad de la aplicación, home, búsqueda y
        consulta de productos.
-   Page Object Model (POM).
-   Fixtures para datos reutilizables.
-   Pruebas API con Playwright.
-   Informes HTML, capturas, vídeos y trazas.
-   Docker para ejecutar Playwright en un contenedor.
-   Docker Compose para levantar un entorno aislado de OpenCart y MySQL.
-   GitHub Actions para ejecutar el pipeline de CI.

> **Nota sobre la validación:** los 26 escenarios forman parte de la
> base del framework. Su inclusión no implica que todos hayan superado
> una ejecución contra cada instalación de OpenCart. Los selectores, los
> datos disponibles y las rutas API deben validarse contra la instancia
> utilizada.

## Tecnologías

  Tecnología         Uso
  ------------------ ----------------------------------
  JavaScript         Lenguaje del proyecto
  Node.js 20         Entorno de ejecución
  Playwright         Automatización UI y API
  Docker             Contenedores
  Docker Compose     Orquestación de OpenCart y MySQL
  OpenCart 4.1.0.3   Aplicación bajo pruebas
  MySQL 8.0          Base de datos
  GitHub Actions     Integración continua

## Requisitos

Para ejecución local:

-   Node.js 20 o superior.
-   npm.
-   Una instalación accesible de OpenCart, o Docker para levantar el
    entorno incluido.
-   Docker Desktop con Docker Compose, si se utiliza el entorno
    contenerizado.

## Instalación local

Clona el repositorio e instala las dependencias:

``` bash
git clone https://github.com/f36fll0/qa-automation-playwright.git
cd qa-automation-playwright
npm ci
npx playwright install chromium
```

Copia `.env.example` a `.env` y configura la URL de la instalación que
quieras probar.

En Windows CMD:

``` cmd
copy .env.example .env
```

En el archivo `.env`, configura como mínimo la URL base que utilice el
proyecto. Por ejemplo:

``` env
BASE_URL=http://localhost
```

Ajusta el valor a la dirección y puerto reales de tu instalación.

## Ejecución de las pruebas

Ejecutar toda la suite:

``` bash
npm test
```

Ejecutar únicamente las pruebas UI:

``` bash
npm run test:ui
```

Ejecutar únicamente las pruebas API:

``` bash
npm run test:api
```

Ejecutar con navegador visible:

``` bash
npm run test:headed
```

Ejecutar en modo depuración:

``` bash
npm run test:debug
```

Abrir el informe HTML:

``` bash
npm run report
```

Los informes se generan en `playwright-report/`. Los resultados y
evidencias se guardan en `test-results/` según la configuración de
Playwright.

## Estructura del proyecto

``` text
qa-automation-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── docker/
│   ├── Dockerfile
│   ├── Dockerfile.opencart
│   └── docker-compose.yml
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
├── .dockerignore
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Diseño del framework

### Page Object Model

Cada Page Object agrupa los localizadores y las acciones de una página.
Los tests describen el comportamiento esperado y delegan las
interacciones en esos objetos.

### Fixtures

Los datos de prueba se mantienen separados de los tests para facilitar
su reutilización y mantenimiento.

### API Testing

Las pruebas API utilizan la funcionalidad `request` de Playwright. Las
rutas concretas deben contrastarse con la versión y configuración de
OpenCart que se esté probando.

### Evidencias

La configuración de Playwright genera un informe HTML y conserva trazas,
capturas de pantalla y vídeos cuando se producen fallos, de acuerdo con
la configuración del proyecto.

## Entorno Docker de OpenCart y MySQL

El proyecto incorpora un entorno de pruebas independiente para no
depender de una instalación local ya preparada.

Archivos:

-   `docker/Dockerfile.opencart`: construye la imagen de OpenCart
    4.1.0.3 sobre PHP 8.4 y Apache.
-   `docker/docker-compose.yml`: define los servicios de OpenCart y
    MySQL 8.0.

Desde la raíz del proyecto, arranca el entorno con:

``` bash
docker compose -f docker/docker-compose.yml up -d --build
```

La aplicación queda publicada en:

``` text
http://localhost:8080/
```

Para consultar los registros:

``` bash
docker compose -f docker/docker-compose.yml logs
```

Para detener y eliminar el entorno y su volumen de datos:

``` bash
docker compose -f docker/docker-compose.yml down -v
```

> **Importante:** `down -v` elimina también el volumen de la base de
> datos de este entorno. Utilízalo únicamente cuando quieras descartar
> los datos de prueba y comenzar desde cero. Las credenciales incluidas
> en Compose son valores de desarrollo/prueba; no deben utilizarse en
> producción.

## Docker para ejecutar Playwright

`docker/Dockerfile` utiliza la imagen oficial de Playwright y permite
ejecutar las pruebas dentro de un contenedor.

Ejemplo de construcción:

``` bash
docker build -t opencart-playwright -f docker/Dockerfile .
```

Si se ejecuta Playwright en un contenedor separado, este debe poder
alcanzar la URL de OpenCart. En Docker Desktop puede utilizarse
`host.docker.internal` para acceder a un servicio publicado en el host.
Si ambos servicios están en Docker, es preferible conectarlos a una red
Docker común y utilizar el nombre del servicio como hostname.

## CI/CD con GitHub Actions

El workflow está definido en:

``` text
.github/workflows/playwright.yml
```

Se denomina **Playwright Tests** y está configurado para ejecutarse en:

-   `push` a las ramas `main` y `clean-code`.
-   `pull_request` hacia `main` y `clean-code`.
-   Ejecución manual mediante `workflow_dispatch`.

### Flujo del pipeline

1.  Descarga el repositorio mediante `actions/checkout`.
2.  Configura Node.js 20.
3.  Instala dependencias con `npm ci`.
4.  Instala Chromium y sus dependencias con Playwright.
5.  Construye y levanta OpenCart y MySQL mediante Docker Compose.
6.  Comprueba que OpenCart responde en `http://localhost:8080/`.
7.  Ejecuta las pruebas con `BASE_URL=http://localhost:8080`.
8.  Publica los informes y resultados como artefactos.
9.  Muestra los logs de Docker si falla la ejecución.
10. Detiene el entorno y elimina el volumen de prueba.

El runner está fijado en **Ubuntu 24.04** (`ubuntu-24.04`) para mantener
un entorno compatible con la versión de Playwright utilizada y evitar
cambios inesperados asociados a `ubuntu-latest`.

### Consultar ejecuciones

Las ejecuciones pueden consultarse en:

[GitHub Actions --
qa-automation-playwright](https://github.com/f36fll0/qa-automation-playwright/actions)

Los artefactos del workflow incluyen `playwright-report/` y
`test-results/`, con la retención definida en el propio workflow.

## Configuración y mantenimiento

Antes de adaptar el framework a otra instalación:

1.  Configura `BASE_URL` con la URL correcta.
2.  Comprueba los selectores de UI con el inspector de Playwright.
3.  Verifica que los productos y datos utilizados por los tests existen.
4.  Contrasta las rutas API con la versión concreta de OpenCart.
5.  Utiliza una base de datos y cuentas dedicadas a pruebas.
6.  No guardes contraseñas ni secretos en el repositorio. Para CI,
    utiliza GitHub Secrets cuando sean necesarios.

## Estado del proyecto

El repositorio contiene el framework de pruebas, los archivos Docker y
el workflow de GitHub Actions. El pipeline está preparado para levantar
el entorno y ejecutar la suite. La ejecución completa debe considerarse
validada cuando una ejecución de GitHub Actions termine correctamente y
se hayan revisado los resultados y artefactos.

## Autoría

Proyecto de práctica y portfolio de **QA Automation**, centrado en
Playwright, JavaScript, pruebas UI/API, Docker y CI/CD.
