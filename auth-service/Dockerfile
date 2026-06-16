FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY auth-service/package.json ./auth-service/
COPY shared/verifyToken/package.json ./shared/verifyToken/
COPY shared/db/package.json ./shared/db/
COPY shared/logger/package.json ./shared/logger/
COPY shared/cors/package.json ./shared/cors/

RUN npm install -w auth-service

COPY auth-service ./auth-service
COPY shared/verifyToken ./shared/verifyToken
COPY shared/db ./shared/db
COPY shared/logger ./shared/logger
COPY shared/cors ./shared/cors

WORKDIR /app/auth-service

EXPOSE 3001

CMD ["npm", "run", "dev"]
