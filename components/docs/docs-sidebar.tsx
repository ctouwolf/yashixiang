"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Code, MessageCircle, Image, ShoppingBag, Layers, List, ChevronRight } from "@/components/icons";

interface NavItem {
  label: string;
  href: string;
  icon: "overview" | "quickstart" | "openai";
}

const SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: "入门",
    items: [
      { label: "概览", href: "/docs", icon: "overview" },
      { label: "快速开始", href: "/docs/quickstart", icon: "quickstart" },
    ],
  },
  {
    title: "API 参考",
    items: [
      { label: "OpenAI 兼容总览", href: "/docs/openai", icon: "openai" },
      { label: "对话模型", href: "/docs/openai#chat", icon: "openai" },
      { label: "生图模型", href: "/docs/openai#images", icon: "openai" },
      { label: "视频模型", href: "/docs/openai#videos", icon: "openai" },
      { label: "商品解析", href: "/docs/openai#parse", icon: "openai" },
      { label: "向量模型", href: "/docs/openai#embeddings", icon: "openai" },
      { label: "模型列表", href: "/docs/openai#models", icon: "openai" },
      { label: "Nano Banana 2", href: "/docs/nano-banana", icon: "openai" },
    ],
  },
];

const ICON: Record<NavItem["icon"], React.ReactNode> = {
  overview: <BookOpen size={16} />,
  quickstart: <ChevronRight size={16} />,
  openai: <Code size={16} />,
};

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return pathname === href.split("#")[0];
  return pathname === href;
}

export function DocsSidebar() {
  const pathname = usePathname();
  return (
    <nav className="space-y-6">
      {SECTIONS.map((sec) => (
        <div key={sec.title}>
          <h4 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">{sec.title}</h4>
          <ul className="space-y-0.5">
            {sec.items.map((it) => {
              const active = isActive(pathname, it.href);
              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    className={`group flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                      active
                        ? "bg-violet-50 font-medium text-violet-700"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                    }`}
                  >
                    {ICON[it.icon]}
                    <span>{it.label}</span>
                    {active && <ChevronRight size={14} className="ml-auto text-violet-400" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
