# Multi-stage build for Next.js application using Bun

# Enable Docker BuildKit syntax
# syntax=docker/dockerfile:1

# Stage 1: Build the Next.js application
FROM oven/bun:1-alpine AS build

# Define build arguments
ARG BUILD_COMMAND=build:docker
ARG NODE_ENV=production

# Set environment variables
ENV NODE_ENV=${NODE_ENV}
ENV NPM_CONFIG_LEGACY_PEER_DEPS=true

# Install system dependencies
RUN apk add --no-cache \
    python3 \
    py3-pip \
    py3-setuptools \
    make \
    g++ \
    curl \
    && pip install --break-system-packages setuptools

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json bun.lockb* ./

# Install dependencies using Bun
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Build the application using Bun
RUN bun run ${BUILD_COMMAND}

# Stage 2: Production runtime
FROM oven/bun:1-alpine AS production

# Install curl for health checks
RUN apk add --no-cache curl

# Set working directory
WORKDIR /app

# Create a non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy built application from the build stage
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /app/public ./public
COPY --from=build --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=build --chown=nextjs:nodejs /app/package.json ./package.json

# Switch to non-root user
USER nextjs

# Expose the port the app runs on
EXPOSE 3000

# Set environment to production
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Health check using curl
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:3000 || exit 1

# Start the application using Node.js (for standalone Next.js build)
CMD ["node", "server.js", "--hostname", "0.0.0.0", "--port", "3000"]