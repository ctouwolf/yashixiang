"use client";

import { useState } from "react";
import { MODELS } from "@/lib/models";
import { BadgeCheck } from "@/components/icons";

const TABS = [
  { id: "all", label: "全部" },
  { id: "OpenAI", label: "OpenAI" },
  { id: "Anthropic", label: "Anthropic" },
  { id: "Google", label: "Google Gemini" },
  { id: "DeepSeek", label: "DeepSeek" },
  { id: "Alibaba", label: "国产精选" },
  { id: "Moonshot", label: "Moonshot" },
] as const;

const TYPE_LABEL: Record<string, string> = {
  chat: "对话",
  image: "生图",
  video: "视频",
  embed: "向量",
};

export function ProviderMatrix() {
  const [tab, setTab] = useState<string>("all");
  const filtered = MODELS.filter((m) => tab === "all" || m.provider === tab);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              tab === t.id ? "bg-violet-600 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => (
          <div key={m.id} className="group rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-violet-300 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-semibold text-zinc-900">{m.id}</span>
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-500">
                {TYPE_LABEL[m.type] ?? m.type}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-zinc-600">{m.description}</p>
            <div className="mt-2 text-xs text-zinc-400">
              {m.pricePerCall != null ? `${m.pricePerCall} 元/次` : `输入¥${m.inputPrice}/M · 输出¥${m.outputPrice}/M`}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
