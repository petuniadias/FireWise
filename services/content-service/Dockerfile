FROM node:20-alpine
WORKDIR /app

COPY services/content-service/package*.json ./services/content-service/
COPY shared/auth/package.json ./shared/auth/

RUN npm --prefix services/content-service install --omit=dev \
 && npm --prefix shared/auth install --omit=dev

COPY shared ./shared
COPY services/content-service ./services/content-service

WORKDIR /app/services/content-service
ENV NODE_ENV=production
CMD ["node", "src/index.js"]