import Link from "next/link";
import { Logo } from "./site-logo";
import { MessageCircle } from "./icons";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "产品",
    links: [
      { label: "模型商城", href: "/console/playground" },
      { label: "API 密钥", href: "/console/keys" },
      { label: "充值", href: "/console/topup" },
      { label: "API 文档", href: "/docs" },
    ],
  },
  {
    title: "开发者",
    links: [
      { label: "快速开始", href: "/docs/quickstart" },
      { label: "OpenAI 兼容", href: "/docs/openai" },
      { label: "Chat 对话", href: "/docs/openai#chat" },
      { label: "Image 画图", href: "/docs/openai#images" },
    ],
  },
  {
    title: "支持",
    links: [{ label: "联系客服", href: "/console" }],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-600">
          鸭屎香 是一个差异化的大模型 API 聚合分发网关，将 OpenAI、Claude、Gemini、DeepSeek、Qwen、Kimi 等 300+
          模型整合为一个统一接口。智能路由、实时计费、多协议互转、企业级稳定。
        </p>
        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          <Logo />
          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-zinc-900">{c.title}</h4>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-zinc-500 transition-colors hover:text-violet-600">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-200 pt-6 text-xs text-zinc-400 sm:flex-row">
          <span>© 2026 鸭屎香 · YASHIXIANG AI. 保留所有权利。v0.1.0 · powered by Next.js</span>
          <span className="inline-flex items-center gap-1.5">
            <MessageCircle size={13} /> 联系客服
          </span>
        </div>
      </div>
    </footer>
  );
}
