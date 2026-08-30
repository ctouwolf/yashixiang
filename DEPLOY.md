# 部署上线指南（Vercel 免费托管）

本项目是 Next.js 应用，Vercel 会自动识别并用一条流水线构建部署。下面是**从完全没有账号到上线**的完整步骤，照着做即可。

> 目标产物：你的站点会得到一个 `https://<项目名>.vercel.app` 的网址。绑域名、接真实 Model Key 都在 Vercel 后台配置。

---

## 0. 你需要什么

- 一个 **GitHub 账号**（免费）
- 一个 **Vercel 账号**（免费，用 GitHub 一键登录，无需邮箱验证）
- 可选：各厂商的 **API Key**（不填也能跑，走模拟响应）

---

## 1. 把项目推到 GitHub

### 1.1 在 GitHub 新建一个空仓库
浏览器打开 https://github.com/new ，填入仓库名（如 `yashixiang`），**不要**勾选任何初始化文件（README/.gitignore），点击 Create。

记下仓库地址，两种形式都行：
- SSH：`git@github.com:你的用户名/yashixiang.git`
- HTTPS：`https://github.com/你的用户名/yashixiang.git`

### 1.2 本地绑定远程并推送
在项目根目录（`xjjuhe-clone`）执行：

```bash
cd xjjuhe-clone
git remote add origin git@github.com:你的用户名/yashixiang.git   # 或 HTTPS 地址
git branch -M main
git push -u origin main
```

> 第一次推需要登录 GitHub（HTTPS 会弹浏览器授权；或用 SSH key）。也可以直接 `gh repo create yashixiang --public --source=. --push`（需先 `gh auth login`）。

推送后，GitHub 上就能看到代码了。

---

## 2. 用 Vercel 部署

1. 打开 https://vercel.com ，点 **Sign Up**，选 **Continue with GitHub** 授权登录（用它登录 GitHub 账号即可）。
2. 登录后点 **Add New → Project**，再从仓库列表里选你刚推的 `yashixiang`，点 **Import**。
3. Vercel 会自动识别 **Next.js**，框架/构建命令都不用改：
   - Framework Preset：`Next.js`
   - Build Command：`npm run build`
   - Install：`npm install`
4. **Environment Variables**（可选）：见下一节，先填可以后面再加。
5. 点 **Deploy**，等一两分钟。完成后会显示 `https://<项目名>.vercel.app` 和 `https://<项目名>-git-main-<哈希>.vercel.app`。
6. 打开网址即可看到你的网站（首页/文档/控制台/OpenAI 兼容网关全可用）。

> 每次你 `git push`，Vercel 会自动重新部署。

---

## 3. 配置环境变量（真实模型转发）

在 Vercel 项目 → **Settings → Environment Variables** 里添加（Production / Preview 都勾上，或设 New 的值）：

| 变量名 | 对应厂商 |
|---|---|
| `OPENAI_API_KEY` | OpenAI（Base URL 内置 `https://api.openai.com/v1`） |
| `GOOGLE_API_KEY` | Google Gemini |
| `DEEPSEEK_API_KEY` | DeepSeek |
| `ANTHROPIC_API_KEY` | Anthropic / Claude（自动做协议转换） |
| `ALIBABA_API_KEY` | 阿里通义（DashScope） |
| `MOONSHOT_API_KEY` | Moonshot Kimi |
| `ZHIPU_API_KEY` | 智谱 GLM |
| `XAI_API_KEY` | xAI Grok |
| `BYTEDANCE_API_KEY` | 字节豆包（Ark） |

> 填哪个 Key，对应模型就走**真实转发**；没填的走**模拟响应**。也可用 `*_BASE_URL` 覆盖默认上游地址（见 `.env.example`）。
> 你可以用 `_BASE_URL` 指向**你的中转/代理域名**，实现真正的"聚合二道网关"。

---

## 4. 验证

- 首页 / 文档 / 控制台都能打开。
- 控制台 → **创建 API Key**，用生成的 `sk-jp-xxx` 调 `https://<项目名>.vercel.app/v1/chat/completions`（Python/Node SDK 改 base_url 即可）。
- 填了真实 Key 的模型，返回真实内容；没填的返回模拟内容。
- 在线试玩：直接在浏览器选模型、对话、看流式输出。

---

## 5. 重要说明：数据中心化（必读）

Vercel 服务器文件系统**只读**，当前密钥/余额/账本已实现**自动降级为内存存储**（接口不会报错），但：

- 密钥、余额、消费记录在**冷启动/重新部署后会重置**（回到初始余额 ¥10、无密钥）。
- 若需要**长期持久化记账**（像真实网关），请让我把存储层改成**数据库**（推荐 Supabase Postgres、Turso、Upstash Redis 等，均有免费额度），或：
  - 改走 **VPS + Docker**（数据落盘持久），项目已带 `Dockerfile`。

---

## 6. 备选：绑定自定义域名

Settings → **Domains** → 填你的域名 → 按提示到域名商加一条 `A`/`CNAME` 记录即可（免费证书自动配）。

---

## 7. 本地/其他方式运行

```bash
npm install
npm run dev        # 本地开发 http://localhost:3000
npm run build      # 构建
npm run start      # 本地生产运行
```

Docker（自托管/有磁盘的 PaaS）：

```bash
docker build -t yashixiang .
docker run -p 3000:3000 -v $(pwd)/.data:/app/.data yashixiang   # 挂载持久卷保存数据
```
