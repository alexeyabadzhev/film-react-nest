FROM node:22-alpine AS builder
WORKDIR /app

ARG VITE_API_URL=/api/afisha
ARG VITE_CDN_URL=/content/afisha
ENV VITE_API_URL=$VITE_API_URL \
    VITE_CDN_URL=$VITE_CDN_URL

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM alpine:3.20 AS runner
WORKDIR /app
COPY --from=builder /app/dist ./dist
RUN mkdir -p /export
CMD ["sh", "-c", "set -e; rm -rf /export/* /export/.[!.]* /export/..?*; cp -r /app/dist/. /export/"]