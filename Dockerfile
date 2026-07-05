# CampusOS Base Dockerfile
FROM node:18-alpine AS base

# Set working directory
WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy monorepo configuration
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY turbo.json tsconfig.json ./

# Copy packages and services
COPY packages ./packages
COPY services ./services

# Install dependencies
RUN pnpm install --frozen-lockfile

# Generate Prisma Client
RUN cd packages/database && npx prisma generate

# Build all NestJS services
RUN pnpm --filter "./services/**" build

# Default command (overridden by docker-compose)
CMD ["pnpm", "start"]
