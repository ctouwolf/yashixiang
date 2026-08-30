import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { SectionBadge, EntryCard, GradientIcon, BaseInfoRow } from "@/components/docs/primitives";
import { Terminal, Code, MessageCircle, Image, Sparkles, ShoppingBag, Key, BadgeCheck, ArrowRight } from "@/components/icons";
import { getOrigin } from "@/lib/origin";

export default async function DocsPage() {
  const origin = await getOrigin();
  const base = `${origin}/v1`;

  const py = `from openai import OpenAI

client = OpenAI(
    api_key="sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx",
    base_url="${base}",  # 只需改这一行
)

resp = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "你好"}],
)
print(resp.choices[0].message.content)`;

  const node = `import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx",
  baseURL: "${base}", // 只需改这一行
});

const resp = await client.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [{ role: "user", content: "你好" }],
});
console.log(resp.choices[0].message.content);`;

  const curl = `curl ${base}/chat/completions \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
    "model": "gpt-4o-mini",
    "messages": [{"role": "user", "content": "你好"}]
  }'`;

  const baseInfo: [string, React.ReactNode][] = [
    ["Base URL", <code key="b" className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">{base}</code>],
    ["协议", "HTTPS · OpenAI 兼容 · 支持 SSE 流式"],
    ["鉴权方式", <span key="a"><code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">Authorization: Bearer sk-jp-xxx</code></span>],
    ["计费单位", "人民币（CNY），按 token 或按次（图像）"],
    ["速率限制", "按 API Key 配额限制，不限制 QPS"],
    ["错误码", <span key="e">200 / 400 / 401 / 402 / 403 / 404 / 429 / 500 / 502 / 503，标准 OpenAI 错误体</span>],
  ];

  return (
    <div className="space-y-14">
      {/* Hero */}
      <header className="space-y-4">
        <SectionBadge>✦ 文档中心</SectionBadge>
        <h1 className="text-3xl font-bold text-zinc-900">API 文档</h1>
        <p className="max-w-2xl leading-relaxed text-zinc-600">
          鸭屎香 提供 <strong className="text-zinc-900">100% OpenAI 协议兼容</strong> 的统一接口， 一个{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">sk-jp-</code> 开头的密钥 即可调用
          GPT、Claude、Gemini、DeepSeek、通义、Kimi、文生图等几十个模型。
        </p>
      </header>

      {/* Quick result */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">30 秒看到结果</h2>
          <Link href="/docs/quickstart" className="inline-flex items-center gap-1 text-sm font-medium text-violet-600 hover:text-violet-500">
            完整教程 <ArrowRight size={15} />
          </Link>
        </div>
        <p className="text-zinc-600">复制下面任一代码，把 sk-jp-xxx 换成你的 API Key 即可运行：</p>
        <CodeBlock tabs={[{ label: "Python", code: py }, { label: "Node.js", code: node }, { label: "cURL", code: curl }]} />
      </section>

      {/* Entry cards */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">从这里开始</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <EntryCard href="/docs/quickstart" gradient="emerald" icon={Terminal} title="快速开始" desc="5 分钟从注册到第一次成功调用。涵盖创建 API Key、SDK 配置、首次请求。" />
          <EntryCard href="/docs/openai" gradient="violet" icon={Code} title="OpenAI 兼容 API" desc="Chat、Image、Embeddings、Models 完整参考。所有 OpenAI 官方 SDK 直接可用。" />
          <EntryCard href="/docs/openai#chat" gradient="sky" icon={MessageCircle} title="Chat 对话接口" desc="支持流式 SSE、多轮对话、Function Call、Vision。覆盖 GPT/Claude/Gemini/DeepSeek 等。" />
          <EntryCard href="/docs/openai#images" gradient="rose" icon={Image} title="Image 画图接口" desc="兼容 DALL·E 协议。底层支持同步与异步任务（自动轮询），调用方代码完全一致。" />
          <EntryCard href="/docs/nano-banana" gradient="pink" icon={Sparkles} title="Nano Banana 2" desc="文生图、图生图、异步任务、参考图与 Base64 返回格式完整接入说明。" />
          <EntryCard href="/docs/openai#parse" gradient="amber" icon={ShoppingBag} title="商品解析接口" desc="跨平台商品数据提取。支持虾皮、亚马逊、小红书、抖音、Instagram 五大平台，一键获取标题/图片/价格。" />
        </div>
      </section>

      {/* Base info */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">基础信息</h2>
        <dl className="rounded-xl border border-zinc-200 bg-white px-5 py-2 shadow-sm">
          {baseInfo.map(([label, value]) => (
            <BaseInfoRow key={label as string} label={label as string} value={value} />
          ))}
        </dl>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-fuchsia-50 p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900">还没有 API Key？</h3>
          <p className="mt-1 text-sm text-zinc-600">注册并创建 API Key 后，即可在模型商城测试已开放的模型。</p>
        </div>
        <div className="flex gap-2">
          <Link href="/console/keys" className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500">
            <Key size={15} /> 创建 API Key
          </Link>
          <Link href="/console/playground" className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50">
            <BadgeCheck size={15} /> 模型商城在线试
          </Link>
        </div>
      </section>
    </div>
  );
}
