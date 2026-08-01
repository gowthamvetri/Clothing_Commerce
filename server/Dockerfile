# Stage 1: Build stage
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install --include=dev

COPY . .
RUN npx tsc

# Stage 2: Production stage
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm install --only=production

COPY --from=builder /app/dist ./dist

# Create uploads folder if it doesn't exist
RUN mkdir -p uploads

EXPOSE 3001

CMD ["node", "dist/main.js"]
