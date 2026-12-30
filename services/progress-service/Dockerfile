FROM node:20-alpine
WORKDIR /app

COPY services/progress-service/package*.json ./services/progress-service/
RUN npm --prefix services/progress-service install --omit=dev

COPY shared ./shared
RUN npm --prefix /app/shared/auth install --omit=dev
COPY services/progress-service ./services/progress-service

WORKDIR /app/services/progress-service
CMD ["node", "src/index.js"]