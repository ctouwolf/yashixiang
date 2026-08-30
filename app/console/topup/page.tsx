"use client";

import { useEffect, useState } from "react";
import { fmtMoney } from "@/lib/cost";
import { Wallet, BadgeCheck, CreditCard, Shield } from "@/components/icons";

const PRESETS = [10, 50, 100, 500, 1000];

export default function TopupPage() {
  const [balance, setBalance] = useState<number | null>(null);
  const [amount, setAmount] = useState(100);
  const [custom, setCustom] = useState("");
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/balance").then((r) => r.json()).then((d) => setBalance(d.balance));
  }, []);

  const effective = custom ? Number(custom) : amount;

  async function pay() {
    if (!effective || effective <= 0) return;
    setPaying(true);
    setDone(null);
    const r = await fetch("/api/topup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: effective, source: "模拟支付" }),
    });
    const d = await r.json();
    setBalance(d.balance);
    setPaying(false);
    setDone(`充值成功，已到账 ${fmtMoney(effective)}`);
    setCustom("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">充值</h1>
        <p className="mt-1 text-sm text-zinc-500">余额人民币（CNY）计价，长期有效，用多少扣多少。</p>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
          <Wallet size={15} /> 当前余额 {balance != null ? fmtMoney(balance) : "—"}
        </div>

        <div className="mt-5">
          <div className="mb-2 text-sm font-medium text-zinc-700">选择充值金额</div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                onClick={() => { setAmount(p); setCustom(""); }}
                className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  !custom && amount === p ? "border-violet-500 bg-violet-50 text-violet-700" : "border-zinc-200 text-zinc-600 hover:border-zinc-300"
                }`}
              >
                ¥{p}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 text-sm font-medium text-zinc-700">自定义金额</div>
          <div className="flex items-center gap-2">
            <span className="text-zinc-500">¥</span>
            <input
              type="number"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="输入金额（元）"
              className="w-40 rounded-lg border border-zinc-200 px-3 py-2.5 text-sm focus:border-violet-400 focus:outline-none"
            />
          </div>
        </div>

        <button
          onClick={pay}
          disabled={paying || !effective || effective <= 0}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:opacity-50 sm:w-auto"
        >
          <CreditCard size={16} /> {paying ? "支付中…" : `充值 ¥${effective || 0}`}
        </button>

        {done && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-emerald-600">
            <BadgeCheck size={16} /> {done}
          </p>
        )}

        <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-zinc-400">
          <Shield size={13} /> 演示环境：本页为本地模拟支付，真实渠道（微信/支付宝）可后续接入。
        </p>
      </div>
    </div>
  );
}
