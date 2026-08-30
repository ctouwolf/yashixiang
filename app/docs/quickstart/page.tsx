import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { SectionBadge } from "@/components/docs/primitives";
import { ExternalLink, Shield, BookOpen, BadgeCheck, Gauge, Wallet, Check } from "@/components/icons";
import { getOrigin } from "@/lib/origin";

async function quickstartExamples(base: string) {
  const py = `# 1. 安装官方 SDK
# pip install openai
from openai import OpenAI

client = OpenAI(
    api_key="sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx",  # 你的密钥
    base_url="${base}",  # ← 仅需修改这两行
)

resp = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "用一句话介绍你自己"}],
)
print(resp.choices[0].message.content)`;

  const node = `# 1. 安装官方 SDK
# npm install openai
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx", // 你的密钥
  baseURL: "${base}", // ← 仅需修改这两行
});

const resp = await client.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [{ role: "user", content: "用一句话介绍你自己" }],
});
console.log(resp.choices[0].message.content);`;

  const curl = `curl ${base}/chat/completions \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
    "model": "gpt-4o-mini",
    "messages": [{"role": "user", "content": "用一句话介绍你自己"}]
  }'`;

  const go = `package main

import (
  "bytes"
  "encoding/json"
  "fmt"
  "net/http"
)

func main() {
  body, _ := json.Marshal(map[string]any{
    "model": "gpt-4o-mini",
    "messages": []map[string]string{{"role": "user", "content": "用一句话介绍你自己"}},
  })
  req, _ := http.NewRequest("POST", "${base}/chat/completions", bytes.NewBuffer(body))
  req.Header.Set("Authorization", "Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx")
  req.Header.Set("Content-Type", "application/json")
  resp, _ := http.DefaultClient.Do(req)
  defer resp.Body.Close()
  fmt.Println(resp.Status)
}`;

  const streamPy = `stream = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "数 1 到 10"}],
    stream=True,
)
for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)`;

  const streamNode = `const stream = await client.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [{ role: "user", content: "数 1 到 10" }],
  stream: true,
});
for await (const chunk of stream) {
  if (chunk.choices[0]?.delta?.content) {
    process.stdout.write(chunk.choices[0].delta.content);
  }
}`;

  return { py, node, curl, go, streamPy, streamNode };
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="relative pl-14">
      <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-violet-600 text-sm font-bold text-white">{n}</span>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export default async function QuickstartPage() {
  const origin = await getOrigin();
  const base = `${origin}/v1`;
  const ex = await quickstartExamples(base);

  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <SectionBadge>入门</SectionBadge>
        <h1 className="text-3xl font-bold text-zinc-900">快速开始</h1>
        <p className="text-zinc-600">下面 4 步带你从零完成第一次 API 调用，预计 5 分钟。</p>
      </header>

      <div className="space-y-10">
        {/* Step 1 */}
        <Step n={1}>
          <h2 className="text-xl font-semibold text-zinc-900">注册并登录账号</h2>
          <p className="text-zinc-600">
            访问 <Link className="text-violet-600 underline-offset-2 hover:underline" href="/console">登录页</Link> 注册账号。注册成功后即可进入控制台，继续创建 API Key。
          </p>
          <p className="text-sm text-zinc-500">提示： 如果你已经有账号，直接 <Link className="text-violet-600 underline-offset-2 hover:underline" href="/console">登录控制台</Link> 即可。</p>
        </Step>

        {/* Step 2 */}
        <Step n={2}>
          <h2 className="text-xl font-semibold text-zinc-900">创建 API Key</h2>
          <p className="text-zinc-600">
            进入 <Link href="/console/keys" className="text-violet-600 underline-offset-2 hover:underline">控制台 → API 密钥</Link> 页面，点击「创建密钥」按钮，给密钥起个名字（比如「测试」），点确定。
          </p>
          <p className="text-zinc-600">
            系统会立即显示一个以 <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">sk-jp-</code> 开头的字符串， 这就是你的 API Key。这个密钥只会显示一次，请立即复制保存到安全的地方。
          </p>
          <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            <Shield size={17} className="mt-0.5 shrink-0" />
            <p>安全提醒： API Key 等同于账号密码，泄露后可能被别人盗用余额。请勿在前端代码、公开仓库、截图等场景中暴露密钥。 如果怀疑泄露，立刻去 /console/keys 删除该密钥。</p>
          </div>
        </Step>

        {/* Step 3 */}
        <Step n={3}>
          <h2 className="text-xl font-semibold text-zinc-900">第一次 API 调用</h2>
          <p className="text-zinc-600">下方代码已经准备好。把 sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx 替换成你刚刚拿到的密钥，运行即可看到 AI 回复。</p>
          <CodeBlock
            tabs={[
              { label: "Python", code: ex.py },
              { label: "Node.js", code: ex.node },
              { label: "cURL", code: ex.curl },
              { label: "Go", code: ex.go },
            ]}
          />
          <p className="text-sm text-zinc-500">
            相比 OpenAI 官方代码 仅需修改 2 行：<code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs">api_key</code> 与{" "}
            <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs">base_url</code>，其余完全一致。
          </p>
        </Step>

        {/* Step 4 */}
        <Step n={4}>
          <h2 className="text-xl font-semibold text-zinc-900">启用流式输出（推荐）</h2>
          <p className="text-zinc-600">
            流式（streaming）模式下，模型生成多少字就立刻推送多少字，用户能像看打字机一样实时看到回复， 体感比一次性返回快 5-10 倍。把 stream=true 加到请求里即可：
          </p>
          <CodeBlock tabs={[{ label: "Python", code: ex.streamPy }, { label: "Node.js", code: ex.streamNode }]} />
        </Step>
      </div>

      {/* Next steps */}
      <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
        <div className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
          <Check size={16} /> 搞定！接下来你可以
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { icon: BookOpen, t: "阅读完整 API 参考", d: "了解所有支持的参数、模型清单、错误码", href: "/docs/openai" },
            { icon: BadgeCheck, t: "在模型商城实时调试", d: "无需写代码，直接在浏览器调用任意模型", href: "/console/playground" },
            { icon: Gauge, t: "查看调用日志和消费明细", d: "每次调用的耗时、token 数、价格都有记录", href: "/console" },
            { icon: Wallet, t: "了解定价", d: "所有模型的输入/输出/按次单价", href: "/console/topup" },
          ].map((it) => (
            <Link key={it.t} href={it.href} className="group flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-violet-300 hover:shadow-md">
              <it.icon size={18} className="mt-0.5 shrink-0 text-violet-600" />
              <div>
                <div className="text-sm font-semibold text-zinc-900">{it.t}</div>
                <div className="mt-0.5 text-xs text-zinc-500">{it.d}</div>
              </div>
              <ExternalLink size={14} className="ml-auto self-center text-zinc-300 group-hover:text-violet-500" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
