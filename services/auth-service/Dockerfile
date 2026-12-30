FROM node:20-alpine
WORKDIR /app

COPY services/auth-service/package*.json ./services/auth-service/
COPY shared/auth/package.json ./shared/auth/

RUN npm --prefix services/auth-service install --omit=dev \
 && npm --prefix shared/auth install --omit=dev

COPY shared ./shared
COPY services/auth-service ./services/auth-service

WORKDIR /app/services/auth-service
ENV NODE_ENV=production
CMD ["node", "src/index.js"]