# Multi-stage build for Next.js application

# Stage 1: Build the Next.js application
FROM node:20-alpine AS build

# Define build argument for the build command
ARG BUILD_COMMAND=build:docker

# Install Python and build tools for node-sass
RUN apk add --no-cache python3 py3-pip py3-setuptools make g++ \
    && pip install --break-system-packages setuptools

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy source code
COPY . .

# Build the application using the specified build command
RUN npm run ${BUILD_COMMAND}

# Stage 2: Serve the application with Next.js standalone
FROM node:20-alpine AS production

# Set working directory
WORKDIR /app

# Create a non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built application from the build stage
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /app/public ./public

# Switch to non-root user
USER nextjs

# Expose the port the app runs on
EXPOSE 3000

# Set environment to production
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Start the application
CMD ["node", "server.js", "--hostname", "0.0.0.0", "--port", "3000"]