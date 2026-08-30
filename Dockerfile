# ---- dep 阶段:装依赖 ----
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---- build 阶段:构建 ----
FROM node:24-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- run 阶段:最小运行镜像 ----
FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

# 创建非 root 用户,并让 /app 可写(本地账本 .data 需要写权限)
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs
RUN mkdir -p .data && chown -R nextjs:nodejs /app

COPY --from=build /app/public ./public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
