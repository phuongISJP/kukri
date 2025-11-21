# Build stage
FROM oven/bun:1-alpine as build

# Set build arguments
# These values are read from .env file when using docker-compose
# Or can be passed via --build-arg when using docker build directly
ARG BUILD_ENV=staging
ARG COUNTRY_CODE=id

# Validate arguments
RUN if [ "$BUILD_ENV" != "staging" ] && [ "$BUILD_ENV" != "production" ]; then \
      echo "Error: BUILD_ENV must be 'staging' or 'production'" && exit 1; \
    fi

RUN if [ "$COUNTRY_CODE" != "vn" ] && [ "$COUNTRY_CODE" != "id" ] && [ "$COUNTRY_CODE" != "th" ]; then \
      echo "Error: COUNTRY_CODE must be 'vn', 'id', or 'th'" && exit 1; \
    fi

WORKDIR /app

# Copy package files for dependency installation
COPY package.json bun.lock* ./

# Install dependencies using bun
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Build the application for specific country and environment
# Maps to npm scripts: build.staging.vn, build.production.id, etc.
RUN bun run build.${BUILD_ENV}.${COUNTRY_CODE}

# Production stage with Nginx
FROM nginx:alpine

# Copy custom nginx configuration if needed
# COPY nginx.conf /etc/nginx/nginx.conf

# Copy built application from build stage
COPY --from=build /app/dist/kukri-accesstrade-publisher-dashboard /usr/share/nginx/html

# Create nginx configuration for Angular routing (handle 404 to index.html)
RUN echo 'server { \
    listen 80; \
    server_name localhost; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
    # Gzip compression \
    gzip on; \
    gzip_vary on; \
    gzip_min_length 1024; \
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json; \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

# Add healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
