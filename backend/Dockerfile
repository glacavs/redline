# Simple dev Dockerfile (optional)
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci || npm i
COPY . .
RUN npm run build || true
EXPOSE 8080
CMD ["npm","run","dev"]
