# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ARG VITE_BACKEND_URL=blank
ARG VITE_TEXT_BOT_USERNAME=blank
ARG VITE_USER_BOT_USERNAME=blank

ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}
ENV VITE_TEXT_BOT_USERNAME=${VITE_TEXT_BOT_USERNAME}
ENV VITE_USER_BOT_USERNAME=${VITE_USER_BOT_USERNAME}

RUN echo "Building with VITE_BACKEND_URL=${VITE_BACKEND_URL}" && npm run build

# Runtime — раздача статики
FROM node:20-alpine AS runner

WORKDIR /app

RUN npm install -g serve

COPY --from=builder /app/dist ./dist

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]