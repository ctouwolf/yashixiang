# 鸭屎香 · YASHIXIANG AI — 大模型 API 聚合网关（复刻）

一个用 **Next.js + Tailwind CSS** 复刻的 AI 聚合 API 网关，包含：

- **前端文档站**：首页落地页、`/docs` 文档中心、`/docs/quickstart` 快速开始、`/docs/openai` OpenAI 兼容参考、`/docs/nano-banana` 生图文档。
- **控制台**：概览、在线试玩、API 密钥管理、充值。
- **OpenAI 兼容网关**：`/v1/chat/completions`、`/v1/models`、`/v1/embeddings`、`/v1/images/generations`、`/v1/images/edits`、`/v1/videos`、`/v1/parse/*`，统一鉴权（`Bearer sk-jp-xxx`）+ 计费记账。

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000 即可。

> 内置 Node 较新版本（本项目在 Node 24 上开发）。macOS 若无 Node，可安装官方预编译二进制后把其加入 PATH。

## 配置上游厂商（可选）

复制 `.env.example` 为 `.env.local`，填入对应厂商的 API Key 后，`/v1/chat/completions` 会**真实转发**到该上游：

```bash
cp .env.example .env.local
```

- 填入 Key 的模型 → 走真实上游转发（OpenAI 兼容直转；Claude 走 Anthropic Messages 协议转换）。
- 未填的模型 → 返回**模拟响应**，页面与流程依然可跑通。

## 架构

```
app/
  page.tsx                      # 首页落地页
  docs/                         # 文档站（sidebar + 内容）
  console/                      # 控制台（概览/试玩/密钥/充值）
  api/                          # 控制台后端（keys/balance/topup）
  v1/                           # OpenAI 兼容网关
    chat/completions/route.ts   # 对话（流式/非流式，真实转发或模拟）
    models/embeddings/
    images/generations|edits/
    videos/ parse/
lib/
  models.ts   # 模型目录 + 定价
  providers.ts# 厂商路由 + 环境变量配置
  upstream.ts # 上游转发/Anthropic 转换/模拟
  store.ts    # 本地 JSON 持久化（密钥/余额/账本）
  auth.ts     # Bearer 鉴权
  tasks.ts    # 异步任务（图像/视频）内存存储
```

## 说明

- **计费**：本地账本（`.data/store.json`），按模型定价估算扣费；真实支付渠道可后续接入。
- **生产化**：`store.ts` 应替换为数据库；API Key 应哈希存储；上游路由与 Anthropic SSE 解析建议用成熟 SDK 重写；异步任务应使用持久化队列 + worker。
- 站点为演示用途，内容与视觉借鉴参考站，非官方站点。

## 常用脚本

```bash
npm run dev     # 开发
npm run build   # 构建
npm run start   # 生产启动
```
