# Contexto de build: raiz do repositório (usa a pasta shared/)
FROM node:22-alpine

ENV NODE_ENV=production PORT=3005
WORKDIR /app

COPY services/content-service/package*.json services/content-service/
RUN cd services/content-service && npm ci --omit=dev

COPY shared/auth/package*.json shared/auth/
RUN cd shared/auth && npm ci --omit=dev

COPY shared shared
COPY services/content-service services/content-service

WORKDIR /app/services/content-service
USER node
EXPOSE 3005

HEALTHCHECK --interval=10s --timeout=3s --start-period=180s --retries=3 \
  CMD wget -q -O /dev/null "http://127.0.0.1:$PORT/health" || exit 1

CMD ["node", "src/index.js"]
