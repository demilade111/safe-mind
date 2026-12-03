ARG NODE_IMAGE=node:20-alpine

FROM ${NODE_IMAGE} AS build
ARG VITE_API_URL=http://localhost:3000
ENV VITE_API_URL=${VITE_API_URL}
WORKDIR /app
COPY . .
RUN npm ci -w frontend --no-audit --no-fund
RUN npm run build -w frontend

FROM nginx:1.27-alpine AS prod
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/frontend/dist /usr/share/nginx/html
EXPOSE 8080
