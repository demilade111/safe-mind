FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY booking-service/package.json ./booking-service/
COPY shared/verifyToken/package.json ./shared/verifyToken/
COPY shared/db/package.json ./shared/db/
COPY shared/logger/package.json ./shared/logger/
COPY shared/cors/package.json ./shared/cors/
COPY shared/rateLimiter/package.json ./shared/rateLimiter/

RUN npm install -w booking-service

COPY booking-service ./booking-service
COPY shared/verifyToken ./shared/verifyToken
COPY shared/db ./shared/db
COPY shared/logger ./shared/logger
COPY shared/cors ./shared/cors
COPY shared/rateLimiter ./shared/rateLimiter

WORKDIR /app/booking-service

EXPOSE 3003

CMD ["npm", "run", "dev"]
