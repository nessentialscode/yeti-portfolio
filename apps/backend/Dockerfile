# Multi-stage production build for NestJS Backend
FROM node:20-alpine AS builder

WORKDIR /app

# Copy root package and workspace packages
COPY package*.json ./
COPY packages/ packages/
COPY apps/backend/ apps/backend/

# Install all dependencies including devDependencies for build
RUN npm ci

# Build shared library
RUN npm run build:shared

# Generate Prisma Client and build NestJS
WORKDIR /app/apps/backend
RUN npx prisma generate
RUN npm run build

# Production Runner stage
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000

COPY package*.json ./
COPY packages/ packages/
COPY apps/backend/ apps/backend/

# Install production dependencies only
RUN npm ci --omit=dev

# Copy compiled outputs from builder
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/apps/backend/dist ./apps/backend/dist
COPY --from=builder /app/apps/backend/prisma ./apps/backend/prisma

WORKDIR /app/apps/backend

EXPOSE 4000

CMD ["node", "dist/main"]
