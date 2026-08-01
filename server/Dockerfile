FROM node:20-alpine

WORKDIR /app

# Copy package info and install dependencies
COPY package*.json ./
RUN npm install

# Copy source files
COPY . .

# Build TypeScript to dist
RUN npx nest build || npx tsc

# Ensure uploads directory exists
RUN mkdir -p uploads

EXPOSE 3001

CMD ["node", "dist/main.js"]
