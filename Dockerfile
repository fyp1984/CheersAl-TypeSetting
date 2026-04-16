FROM node:22-alpine AS builder
WORKDIR /app
RUN corepack enable
COPY . .
RUN pnpm install --no-frozen-lockfile && pnpm web build

FROM nginx:alpine
COPY docker/nginx.cheersai-typesetting.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/apps/web/dist /usr/share/nginx/html/CheersAI-TS
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
