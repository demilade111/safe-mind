FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY user-service/package.json ./user-service/

RUN npm install -w user-service

COPY user-service ./user-service

WORKDIR /app/user-service

EXPOSE 3002

CMD ["npm", "run", "dev"]
