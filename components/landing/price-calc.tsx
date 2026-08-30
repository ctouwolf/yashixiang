"use client";

import { useState } from "react";
import { MODELS } from "@/lib/models";
import { estimateTokenCost, fmtMoney, roughTokens } from "@/lib/cost";

export function PriceCalc() {
  const chat = MODELS.filter((m) => m.type === "chat");
  const [modelId, setModelId] = useState(chat[0]?.id ?? "");
  const [msg, setMsg] = useState(5000); // 输入 tokens
  const [msgOut] = useState(2000); // 输出 tokens

  const ctx = 8000; // 上下文占用
  const input = msg + ctx;
  const cost = estimateTokenCost(modelId, input, msgOut);
  const model = chat.find((m) => m.id === modelId);
  const calls10k = cost > 0 ? Math.round(10000 / cost) : 0;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <label className="block text-sm font-medium text-zinc-700">选择模型</label>
      <select
        value={modelId}
        onChange={(e) => setModelId(e.target.value)}
        className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm focus:border-violet-400 focus:outline-none"
      >
        {chat.map((m) => (
          <option key={m.id} value={m.id}>
            {m.id}
          </option>
        ))}
      </select>

      <label className="mt-5 block text-sm font-medium text-zinc-700">
        输入 tokens（含上下文 {ctx.toLocaleString()}）：<span className="font-semibold text-zinc-900">{input.toLocaleString()}</span>
      </label>
      <input
        type="range"
        min={1000}
        max={100000}
        step={1000}
        value={msg}
        onChange={(e) => setMsg(Number(e.target.value))}
        className="mt-3 w-full accent-violet-600"
      />

      <div className="mt-6 flex items-center justify-between rounded-xl bg-zinc-50 p-4">
        <div>
          <div className="text-xs text-zinc-500">单次调用成本</div>
          <div className="text-2xl font-bold text-zinc-900">{fmtMoney(cost)}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-zinc-500">可调用次数</div>
          <div className="text-sm font-semibold text-violet-600">{calls10k.toLocaleString()} 万次/¥{(10000).toLocaleString()}</div>
        </div>
      </div>
      <p className="mt-3 text-xs text-zinc-400">
        {model ? `${model.name} · 输入¥${model.inputPrice}/M · 输出¥${model.outputPrice}/M` : ""} · 估算仅供参考
      </p>
    </div>
  );
}
