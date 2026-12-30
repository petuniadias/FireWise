FROM node:20-alpine
WORKDIR /app

COPY services/game-service/package*.json ./services/game-service/
RUN npm --prefix services/game-service install --omit=dev

COPY shared ./shared
RUN npm --prefix /app/shared/auth install --omit=dev
COPY services/game-service ./services/game-service

WORKDIR /app/services/game-service
CMD ["node", "src/index.js"]