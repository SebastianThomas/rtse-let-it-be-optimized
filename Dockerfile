# syntax=docker/dockerfile:1
FROM --platform=$BUILDPLATFORM node:22-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci

COPY . .
RUN npm run check \
    && npm run build:public -- --out /app/dist/public \
    && npm run build -- --out /app/dist/presenter

FROM nginx/nginx-unprivileged:stable-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/public/ /usr/share/nginx/html/
COPY --from=build /app/dist/presenter/ /usr/share/nginx/presenter/

EXPOSE 8080 8081
