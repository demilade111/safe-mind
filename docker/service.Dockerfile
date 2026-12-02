ARG NODE_IMAGE=node:20-alpine

FROM ${NODE_IMAGE} AS deps
ARG SERVICE
WORKDIR /app
COPY package.json tsconfig.base.json ./
COPY shared ./shared
COPY ${SERVICE}/package.json ./${SERVICE}/
RUN npm install -w ${SERVICE} --no-audit --no-fund

FROM deps AS dev
ARG SERVICE
COPY ${SERVICE} ./${SERVICE}
WORKDIR /app/${SERVICE}
CMD ["npm", "run", "dev"]

FROM deps AS typecheck
ARG SERVICE
COPY ${SERVICE} ./${SERVICE}
RUN npm run build -w ${SERVICE}

FROM ${NODE_IMAGE} AS prod
ARG SERVICE
ENV NODE_ENV=production
WORKDIR /app
COPY package.json tsconfig.base.json ./
COPY shared ./shared
COPY ${SERVICE}/package.json ./${SERVICE}/
RUN npm install -w ${SERVICE} --omit=dev --no-audit --no-fund && npm cache clean --force
COPY --from=typecheck /app/${SERVICE}/src ./${SERVICE}/src
COPY ${SERVICE}/drizzle ./${SERVICE}/drizzle
WORKDIR /app/${SERVICE}
USER node
CMD ["node", "--import", "tsx", "src/index.ts"]
