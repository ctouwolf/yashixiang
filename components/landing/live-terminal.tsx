"use client";

import { useEffect, useRef, useState } from "react";
import { BadgeCheck } from "@/components/icons";

interface Line {
  id: number;
  model: string;
  region: string;
  latency: string;
  tokens: string;
}

const MODELS = [
  { model: "gpt-4o", region: "🇺🇸 us-east", tk: 320, ms: 180 },
  { model: "gpt-4o-mini", region: "🇺🇸 us-west", tk: 493, ms: 277 },
  { model: "claude-3-5-sonnet", region: "🇺🇸 us-east", tk: 666, ms: 374 },
  { model: "claude-opus-4", region: "🇪🇺 eu-west", tk: 839, ms: 471 },
  { model: "gemini-2.0-flash", region: "🇸🇬 ap-se", tk: 1012, ms: 568 },
  { model: "gemini-2.5-pro", region: "🇯🇵 ap-ne", tk: 1185, ms: 665 },
  { model: "deepseek-chat", region: "🇨🇳 cn-bj", tk: 1358, ms: 762 },
  { model: "deepseek-reasoner", region: "🇭🇰 hk", tk: 1531, ms: 859 },
];

export function LiveTerminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let i = 0;
    const push = () => {
      const src = MODELS[i % MODELS.length];
      const id = Date.now() + i;
      setLines((prev) => [...prev, { id, model: src.model, region: src.region, latency: `${src.ms}ms`, tokens: `${src.tk} tk` }].slice(-8));
      i++;
    };
    push();
    const t = setInterval(push, 1100);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [lines]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
          <BadgeCheck size={13} className="text-emerald-400" /> live · global gateway
        </span>
      </div>
      <div className="grid grid-cols-2 gap-4 border-b border-white/10 px-4 py-3 text-white sm:grid-cols-4">
        <div>
          <div className="text-[11px] text-zinc-500">实时 QPS</div>
          <div className="text-lg font-semibold tabular-nums">642</div>
        </div>
        <div>
          <div className="text-[11px] text-zinc-500">今日 Tokens</div>
          <div className="text-lg font-semibold tabular-nums">1.28M</div>
        </div>
        <div>
          <div className="text-[11px] text-zinc-500">在线模型</div>
          <div className="text-lg font-semibold tabular-nums">312</div>
        </div>
        <div>
          <div className="text-[11px] text-zinc-500">节省 (¥)</div>
          <div className="text-lg font-semibold tabular-nums text-emerald-400">¥5,832</div>
        </div>
      </div>
      <div ref={ref} className="h-40 overflow-hidden px-4 py-2 font-mono text-[12px] text-zinc-300">
        {lines.map((l) => (
          <div key={l.id} className="flex items-center justify-between border-b border-white/5 py-1">
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">{l.region}</span>
              <span className="text-zinc-200">{l.model}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-zinc-400">{l.tokens}</span>
              <span className="text-emerald-400">{l.latency}</span>
              <span className="hidden text-emerald-500 sm:inline">200 OK</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
