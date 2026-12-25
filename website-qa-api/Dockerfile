FROM mcr.microsoft.com/playwright:v1.49.1-noble

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev && npm cache clean --force

# Run as unprivileged user with Chromium sandbox enabled (never --no-sandbox)
USER pwuser
EXPOSE 8080
CMD ["node", "dist/app.js"]
