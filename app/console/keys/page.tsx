"use client";

import { useEffect, useState } from "react";
import { Key, Copy, Check, Trash, Shield, Plus } from "@/components/icons";
import { CopyButton } from "@/components/code-block";

interface ApiKey {
  id: string;
  key: string;
  name: string;
  createdAt: number;
  revoked?: boolean;
}

function mask(k: string) {
  return `${k.slice(0, 8)}········ ${k.slice(-4)}`;
}

export default function KeysPage() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useState<ApiKey | null>(null);

  async function load() {
    const r = await fetch("/api/keys");
    const data = await r.json();
    setKeys(data.keys ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function create() {
    setCreating(true);
    const r = await fetch("/api/keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name || "未命名" }),
    });
    const data = await r.json();
    if (data.key) {
      setCreated(data.key);
      setName("");
      await load();
    }
    setCreating(false);
  }

  async function revoke(id: string) {
    await fetch(`/api/keys?id=${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">API 密钥</h1>
        <p className="mt-1 text-sm text-zinc-500">每个密钥以 sk-jp- 开头，可独立设置名称与撤销。</p>
      </div>

      {/* Create form */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="给密钥起个名字，比如「测试」"
            className="flex-1 rounded-lg border border-zinc-200 px-3 py-2.5 text-sm focus:border-violet-400 focus:outline-none"
          />
          <button
            onClick={create}
            disabled={creating}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:opacity-60"
          >
            <Plus size={16} /> {creating ? "创建中…" : "创建密钥"}
          </button>
        </div>

        {created && (
          <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <Shield size={15} /> 请立即复制保存，此密钥只显示一次
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2.5">
              <code className="break-all font-mono text-sm text-zinc-800">{created.key}</code>
              <CopyButton text={created.key} />
            </div>
          </div>
        )}
      </div>

      {/* List */}
      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-900">已有密钥（{keys.length}）</div>
        {loading ? (
          <p className="px-5 py-8 text-center text-sm text-zinc-400">加载中…</p>
        ) : keys.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-zinc-400">
            <Key className="mx-auto mb-2 text-zinc-300" size={24} />
            还没有密钥，点击上方「创建密钥」开始。
          </p>
        ) : (
          <ul className="divide-y divide-zinc-100">
            {keys.map((k) => (
              <li key={k.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-zinc-900">{k.name}</span>
                    {k.revoked && <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] text-zinc-500">已撤销</span>}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-zinc-400">{mask(k.key)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden text-xs text-zinc-400 sm:inline">{new Date(k.createdAt).toLocaleDateString("zh-CN")}</span>
                  {!k.revoked && (
                    <button
                      onClick={() => revoke(k.id)}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-zinc-500 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash size={13} /> 撤销
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
