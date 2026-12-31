# Contexto de build: raiz do repositório (usa a pasta shared/)
FROM node:22-alpine

ENV NODE_ENV=production PORT=3000
WORKDIR /app

COPY services/api-gateway/package*.json services/api-gateway/
RUN cd services/api-gateway && npm ci --omit=dev

COPY shared shared
COPY services/api-gateway services/api-gateway

WORKDIR /app/services/api-gateway
USER node
EXPOSE 3000

HEALTHCHECK --interval=10s --timeout=3s --start-period=180s --retries=3 \
  CMD wget -q -O /dev/null "http://127.0.0.1:$PORT/health" || exit 1

CMD ["node", "src/index.js"]
