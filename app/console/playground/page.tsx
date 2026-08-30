"use client";

import { useEffect, useRef, useState } from "react";
import { MODELS, getModel } from "@/lib/models";
import { fmtMoney } from "@/lib/cost";
import { Send, StopCircle } from "@/components/icons";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export default function Playground() {
  const chatModels = MODELS.filter((m) => m.type === "chat");
  const [model, setModel] = useState(chatModels[0]?.id ?? "");
  const [key, setKey] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [balance, setBalance] = useState<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  async function ensureKey() {
    if (key) return key;
    const r = await fetch("/api/keys");
    const data = await r.json();
    const active = (data.keys ?? []).find((k: any) => !k.revoked);
    if (active) {
      setKey(active.key);
      return active.key as string;
    }
    const c = await fetch("/api/keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "playground" }),
    });
    const cd = await c.json();
    setKey(cd.key);
    return cd.key as string;
  }

  async function refreshBalance() {
    const r = await fetch("/api/balance");
    const d = await r.json();
    setBalance(d.balance);
  }

  useEffect(() => {
    refreshBalance();
  }, []);

  async function send() {
    if (!input.trim() || loading) return;
    const k = await ensureKey();
    setError("");
    const userMsg: Msg = { role: "user", content: input.trim() };
    const nextMsgs = [...msgs, userMsg];
    setMsgs(nextMsgs);
    setInput("");
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;
    setMsgs((m) => [...m, { role: "assistant", content: "" }]);

    try {
      const resp = await fetch("/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${k}`,
        },
        body: JSON.stringify({ model, messages: nextMsgs, stream: true }),
        signal: controller.signal,
      });

      if (!resp.ok) {
        const text = await resp.text();
        setError(`请求失败（${resp.status}）：${text}`);
        setMsgs((m) => m.slice(0, -1));
        return;
      }

      // 解析 SSE 流
      const reader = resp.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let cur = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const s = line.trim();
          if (!s.startsWith("data:")) continue;
          if (s === "data: [DONE]") continue;
          try {
            const j = JSON.parse(s.slice(5).trim());
            const delta = j.choices?.[0]?.delta?.content ?? "";
            if (delta) {
              cur += delta;
              const c = cur;
              setMsgs((m) => {
                const copy = [...m];
                copy[copy.length - 1] = { role: "assistant", content: c };
                return copy;
              });
            }
          } catch {
            /* ignore partial */
          }
        }
      }
      refreshBalance();
    } catch (e: any) {
      if (e?.name !== "AbortError") {
        setError(`网络错误：${e?.message}`);
        setMsgs((m) => m.slice(0, -1));
      }
    } finally {
      setLoading(false);
    }
  }

  function stop() {
    abortRef.current?.abort();
    setLoading(false);
  }

  const modelInfo = getModel(model);

  return (
    <div className="flex h-[calc(100vh-12rem)] flex-col rounded-xl border border-zinc-200 bg-white shadow-sm">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm focus:border-violet-400 focus:outline-none"
          >
            {chatModels.map((m) => (
              <option key={m.id} value={m.id}>{m.id}</option>
            ))}
          </select>
          {modelInfo && (
            <span className="hidden text-xs text-zinc-500 sm:inline">
              {modelInfo.provider} · 输入 ¥{modelInfo.inputPrice}/M · 输出 ¥{modelInfo.outputPrice}/M
            </span>
          )}
        </div>
        <div className="text-xs text-zinc-400">余额 {balance != null ? fmtMoney(balance) : "—"}</div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
        {msgs.length === 0 && (
          <div className="grid h-full place-items-center text-center">
            <div className="max-w-xs">
              <div className="text-sm font-medium text-zinc-600">选择一个模型，输入内容开始对话</div>
              <div className="mt-1 text-xs text-zinc-400">支持流式输出，像 ChatGPT 一样实时呈现。</div>
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "user" ? "bg-violet-600 text-white" : "bg-zinc-100 text-zinc-800"
              }`}
            >
              {m.content}
              {m.role === "assistant" && loading && i === msgs.length - 1 && (
                <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-zinc-400 align-middle" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Error */}
      {error && <div className="border-t border-rose-100 bg-rose-50 px-4 py-2 text-xs text-rose-600">{error}</div>}

      {/* Input */}
      <div className="border-t border-zinc-100 p-3">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            rows={1}
            placeholder="输入消息，Enter 发送，Shift+Enter 换行…"
            className="flex-1 resize-none rounded-lg border border-zinc-200 px-3 py-2.5 text-sm focus:border-violet-400 focus:outline-none"
          />
          {loading ? (
            <button onClick={stop} className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-zinc-800 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-700">
              <StopCircle size={15} /> 停止
            </button>
          ) : (
            <button onClick={send} disabled={!input.trim()} className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-violet-600 px-4 text-sm font-medium text-white transition-colors hover:bg-violet-500 disabled:opacity-50">
              <Send size={15} /> 发送
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
