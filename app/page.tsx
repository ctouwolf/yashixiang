import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LiveTerminal } from "@/components/landing/live-terminal";
import { ProviderMatrix } from "@/components/landing/provider-matrix";
import { PriceCalc } from "@/components/landing/price-calc";
import { CodeBlock } from "@/components/code-block";
import { SectionBadge, GradientIcon, EntryCard } from "@/components/docs/primitives";
import { Zap, Gauge, Shield, Wallet, Layers, LayoutDashboard, MessageCircle, Terminal as TermIcon, ArrowRight } from "@/components/icons";
import Link from "next/link";

const FEATURES = [
  { icon: Zap, title: "智能路由", desc: "按延迟、可用率、价格三维度自动调度，故障秒切换，比单一供应商稳定 10 倍。", grad: "violet" as const },
  { icon: Gauge, title: "极速响应", desc: "边缘节点部署，平均首 token 时间 < 800ms，流式输出无卡顿。", grad: "emerald" as const },
  { icon: Shield, title: "隐私零留存", desc: "不记录 prompt 与 response 内容，仅保留计费元数据，企业合规无忧。", grad: "sky" as const },
  { icon: Wallet, title: "透明计费", desc: "按实际调用量扣费，余额长期有效，用量明细和账单记录清晰可查。", grad: "amber" as const },
  { icon: Layers, title: "协议互转", desc: "一个端点同时支持 OpenAI / Claude / Gemini 三套协议，跨厂商代码零迁移。", grad: "rose" as const },
  { icon: LayoutDashboard, title: "可视化看板", desc: "实时调用流水、Token 消耗趋势、模型 P95 延迟、错误率告警一屏掌握。", grad: "pink" as const },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                OpenAI 兼容接口 · 300+ AI 模型 · 按量计费
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl">
                一个 Key，统一调用 <span className="text-gradient">AI 模型</span>
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-600">
                支持 OpenAI、Claude、Gemini、DeepSeek、Qwen 等主流模型，一个接口完成调用、计费和用量管理。
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/docs/quickstart" className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500">
                  开始接入 <ArrowRight size={16} />
                </Link>
                <Link href="/console" className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50">
                  进入控制台
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
                <span className="inline-flex items-center gap-1.5"><Shield size={15} className="text-emerald-500" /> HTTPS 已启用</span>
                <span className="inline-flex items-center gap-1.5"><MessageCircle size={15} className="text-emerald-500" /> 100% OpenAI 协议兼容</span>
                <span className="inline-flex items-center gap-1.5"><Gauge size={15} className="text-emerald-500" /> 流式秒回 · &lt;800ms</span>
              </div>
            </div>
            <LiveTerminal />
          </div>
        </section>

        {/* Stats strip */}
        <section className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center sm:px-6 md:grid-cols-4">
            {[
              ["300+", "支持模型"],
              ["99.9%", "SLA 可用率"],
              ["<800ms", "平均首 Token"],
              ["60%", "最高节省成本"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-3xl font-extrabold text-zinc-900">{n}</div>
                <div className="mt-1 text-sm text-zinc-500">{l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionBadge>我们与众不同</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold text-zinc-900">为什么选择 鸭屎香</h2>
          <p className="mt-2 text-zinc-600">不只是简单的 API 转发，我们重新定义了大模型聚合网关。</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:border-violet-300 hover:shadow-md">
                <GradientIcon gradient={f.grad} icon={f.icon} />
                <h3 className="mt-4 text-lg font-semibold text-zinc-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Model matrix */}
        <section className="border-y border-zinc-200 bg-zinc-50/60 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionBadge>模型矩阵</SectionBadge>
            <h2 className="mt-4 text-3xl font-bold text-zinc-900">300+ 顶级模型，一处接入</h2>
            <p className="mt-2 text-zinc-600">统一 OpenAI 协议，自由切换厂商，零迁移成本。</p>
            <div className="mt-8">
              <ProviderMatrix />
            </div>
          </div>
        </section>

        {/* One-line change */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionBadge>零改动接入</SectionBadge>
              <h2 className="mt-4 text-3xl font-bold text-zinc-900">改两行配置，代码无需改动</h2>
              <p className="mt-3 leading-relaxed text-zinc-600">
                相比 OpenAI 官方 SDK，仅需修改 <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm">api_key</code> 与{" "}
                <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm">base_url</code> 两行，其余完全一致。
              </p>
              <ul className="mt-6 space-y-3 text-sm text-zinc-700">
                {["所有 OpenAI 官方 SDK 直接可用", "支持流式 SSE、Function Call、Vision", "生图/视频/向量/解析均 OpenAI 兼容"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <TermIcon size={15} className="text-violet-600" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <CodeBlock
              tabs={[
                { label: "Python", lang: "python", code: `from openai import OpenAI\n\nclient = OpenAI(\n    api_key="sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx",\n    base_url="https://xjjuhe.site/v1",  # 仅需修改这两行\n)\n\nresp = client.chat.completions.create(\n    model="gpt-4o-mini",\n    messages=[{"role": "user", "content": "用一句话介绍你自己"}],\n)\nprint(resp.choices[0].message.content)` },
                { label: "Node.js", lang: "ts", code: `import OpenAI from "openai";\n\nconst client = new OpenAI({\n  apiKey: "sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx",\n  baseURL: "https://xjjuhe.site/v1", // 仅需修改这两行\n});\n\nconst resp = await client.chat.completions.create({\n  model: "gpt-4o-mini",\n  messages: [{ role: "user", content: "用一句话介绍你自己" }],\n});\nconsole.log(resp.choices[0].message.content);` },
              ]}
            />
          </div>
        </section>

        {/* Pricing */}
        <section className="border-y border-zinc-200 bg-zinc-50/60 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionBadge>按量计费 · 长期有效</SectionBadge>
            <h2 className="mt-4 text-3xl font-bold text-zinc-900">价格计算器</h2>
            <p className="mt-2 text-zinc-600">余额长期有效，用多少扣多少，账单清晰可查。</p>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <PriceCalc />
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-zinc-900">定价示例</h3>
                <dl className="mt-4 divide-y divide-zinc-100 text-sm">
                  {[
                    ["gpt-4o-mini", "输入 ¥0.6/M · 输出 ¥2.4/M"],
                    ["claude-sonnet-4", "输入 ¥22/M · 输出 ¥96/M"],
                    ["deepseek-r1", "输入 ¥8/M · 输出 ¥24/M"],
                    ["gpt-image-2", "¥2 / 次"],
                    ["nano_banana_2", "¥0.9 / 次"],
                  ].map(([m, p]) => (
                    <div key={m} className="flex items-center justify-between py-3">
                      <span className="font-mono text-zinc-700">{m}</span>
                      <span className="text-zinc-500">{p}</span>
                    </div>
                  ))}
                </dl>
                <Link href="/console/topup" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 hover:text-violet-500">
                  去充值 <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Entry cards */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-2xl font-bold text-zinc-900">关心的都在这</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <EntryCard href="/docs/quickstart" gradient="emerald" icon={TermIcon} title="快速开始" desc="5 分钟从注册到第一次成功调用。涵盖创建 API Key、SDK 配置、首次请求。" />
            <EntryCard href="/docs/openai" gradient="violet" icon={MessageCircle} title="OpenAI 兼容 API" desc="Chat、Image、Embeddings、Models 完整参考。所有 OpenAI 官方 SDK 直接可用。" />
            <EntryCard href="/console/playground" gradient="sky" icon={Zap} title="在线试玩" desc="无需写代码，直接在浏览器调用任意模型，实时查看响应。" />
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-zinc-200 bg-zinc-950 py-20 text-center">
          <h2 className="text-3xl font-bold text-white">准备好让 AI 为你打工了吗？</h2>
          <p className="mt-3 text-zinc-400">5 分钟即可完成接入，一个 Key 调用全部模型。</p>
          <div className="mt-7 flex items-center justify-center gap-3">
            <Link href="/docs/quickstart" className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500">
              免费开始 <ArrowRight size={16} />
            </Link>
            <Link href="/docs" className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:bg-zinc-900">
              查看文档
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
