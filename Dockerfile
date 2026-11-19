FROM oven/bun:1-alpine AS builder
WORKDIR /app

COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install

COPY . .

# Set Nitro preset to node-server so static assets (.output/public) are served
ENV NITRO_PRESET=node-server
RUN bun run build

FROM oven/bun:1-alpine AS runner
WORKDIR /app

COPY --from=builder /app/.output ./.output
COPY --from=builder /app/package.json ./

ENV PORT=8080
ENV HOST=0.0.0.0
ENV NODE_ENV=production

EXPOSE 8080

CMD ["bun", "run", ".output/server/index.mjs"]
