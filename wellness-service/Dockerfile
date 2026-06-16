FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY wellness-service/package.json ./wellness-service/
COPY shared/verifyToken/package.json ./shared/verifyToken/
COPY shared/db/package.json ./shared/db/
COPY shared/logger/package.json ./shared/logger/
COPY shared/cors/package.json ./shared/cors/

RUN npm install -w wellness-service

COPY wellness-service ./wellness-service
COPY shared/verifyToken ./shared/verifyToken
COPY shared/db ./shared/db
COPY shared/logger ./shared/logger
COPY shared/cors ./shared/cors

WORKDIR /app/wellness-service

EXPOSE 3006

CMD ["npm", "run", "dev"]
