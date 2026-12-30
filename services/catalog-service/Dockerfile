FROM node:20-alpine
WORKDIR /app

COPY services/catalog-service/package*.json ./services/catalog-service/
RUN npm --prefix services/catalog-service install --omit=dev

COPY shared ./shared
RUN npm --prefix /app/shared/auth install --omit=dev
COPY services/catalog-service ./services/catalog-service

WORKDIR /app/services/catalog-service
CMD ["node", "src/index.js"]