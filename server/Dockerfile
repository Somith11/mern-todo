# Backend API image.
FROM node:20-alpine

WORKDIR /app

# Install dependencies first so this layer caches when only source changes.
COPY package.json ./
RUN npm install --omit=dev

# Copy the rest of the source.
COPY . .

ENV NODE_ENV=production
EXPOSE 5000

CMD ["npm", "start"]
