# syntax=docker/dockerfile:1

# ---- Build stage ----
FROM node:24-alpine AS build
WORKDIR /app

# Install dependencies first (better layer caching)
COPY package.json package-lock.json ./
RUN npm ci

# Build the Angular app for the root domain (rajakumar.pro)
COPY . .
RUN npx ng build --configuration production --base-href /

# ---- Runtime stage ----
FROM nginx:alpine AS runtime

# SPA-friendly nginx config (fallback to index.html, caching, gzip, headers)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Angular 22 application builder output
COPY --from=build /app/dist/portfolio/browser /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
