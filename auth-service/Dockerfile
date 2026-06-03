FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY auth-service/package.json ./auth-service/
COPY shared/verifyToken/package.json ./shared/verifyToken/
COPY shared/db/package.json ./shared/db/

RUN npm install -w auth-service

COPY auth-service ./auth-service
COPY shared/verifyToken ./shared/verifyToken
COPY shared/db ./shared/db

WORKDIR /app/auth-service

EXPOSE 3001

CMD ["npm", "run", "dev"]
