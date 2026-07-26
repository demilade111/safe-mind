FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY wellness-service/package.json ./wellness-service/
COPY shared/verifyToken/package.json ./shared/verifyToken/
COPY shared/db/package.json ./shared/db/
COPY shared/logger/package.json ./shared/logger/
COPY shared/cors/package.json ./shared/cors/
COPY shared/rateLimiter/package.json ./shared/rateLimiter/
COPY shared/kafka/package.json ./shared/kafka/

RUN npm install -w wellness-service

COPY wellness-service ./wellness-service
COPY shared/verifyToken ./shared/verifyToken
COPY shared/db ./shared/db
COPY shared/logger ./shared/logger
COPY shared/cors ./shared/cors
COPY shared/rateLimiter ./shared/rateLimiter
COPY shared/kafka ./shared/kafka

WORKDIR /app/wellness-service

EXPOSE 3006

CMD ["npm", "run", "dev"]
