FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY booking-service/package.json ./booking-service/
COPY shared/verifyToken/package.json ./shared/verifyToken/
COPY shared/db/package.json ./shared/db/

RUN npm install -w booking-service

COPY booking-service ./booking-service
COPY shared/verifyToken ./shared/verifyToken
COPY shared/db ./shared/db

WORKDIR /app/booking-service

EXPOSE 3003

CMD ["npm", "run", "dev"]
