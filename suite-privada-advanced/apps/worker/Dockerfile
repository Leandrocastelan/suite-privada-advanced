FROM node:20-slim
WORKDIR /app
COPY package.json package-lock.json* npm-shrinkwrap.json* ./
RUN npm pkg set scripts.prepare="echo skip" && npm ci || (npm install && echo "fallback install")
COPY . .
CMD ["npm","run","start:dev"]
