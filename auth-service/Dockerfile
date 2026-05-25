FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY auth-service/package.json ./auth-service/

RUN npm install -w auth-service

COPY auth-service ./auth-service

WORKDIR /app/auth-service

EXPOSE 3001

CMD ["npm", "run", "dev"]
