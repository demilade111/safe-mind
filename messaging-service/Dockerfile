FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY messaging-service/package.json ./messaging-service/
COPY shared/verifyToken/package.json ./shared/verifyToken/
COPY shared/db/package.json ./shared/db/
COPY shared/logger/package.json ./shared/logger/
COPY shared/cors/package.json ./shared/cors/
COPY shared/rateLimiter/package.json ./shared/rateLimiter/
COPY shared/events/package.json ./shared/events/

RUN npm install -w messaging-service

COPY messaging-service ./messaging-service
COPY shared/verifyToken ./shared/verifyToken
COPY shared/db ./shared/db
COPY shared/logger ./shared/logger
COPY shared/cors ./shared/cors
COPY shared/rateLimiter ./shared/rateLimiter
COPY shared/events ./shared/events

WORKDIR /app/messaging-service

EXPOSE 3005

CMD ["npm", "run", "dev"]
