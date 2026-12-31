# Contexto de build: raiz do repositório (usa a pasta shared/)
FROM node:22-alpine

ENV NODE_ENV=production PORT=3001
WORKDIR /app

COPY services/auth-service/package*.json services/auth-service/
RUN cd services/auth-service && npm ci --omit=dev

COPY shared/auth/package*.json shared/auth/
RUN cd shared/auth && npm ci --omit=dev

COPY shared shared
COPY services/auth-service services/auth-service

WORKDIR /app/services/auth-service
USER node
EXPOSE 3001

HEALTHCHECK --interval=10s --timeout=3s --start-period=180s --retries=3 \
  CMD wget -q -O /dev/null "http://127.0.0.1:$PORT/health" || exit 1

CMD ["node", "src/index.js"]
