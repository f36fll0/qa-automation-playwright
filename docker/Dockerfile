# Imagen oficial de Playwright con Chromium y sus dependencias del sistema.
# La versión del paquete @playwright/test debe coincidir con la versión de la imagen.
FROM mcr.microsoft.com/playwright:v1.56.1-noble

WORKDIR /app

# Copiamos primero los manifiestos para aprovechar la caché de Docker.
COPY package*.json ./
RUN npm ci

# Copiamos el framework de pruebas.
COPY . .

# BASE_URL se proporciona al ejecutar el contenedor.
CMD ["npm", "test"]
