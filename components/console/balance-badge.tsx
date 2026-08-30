"use client";

import { useEffect, useState } from "react";
import { fmtMoney } from "@/lib/cost";
import { BadgeCheck } from "@/components/icons";

// 客户端实时余额徽章：挂载后从 /api/balance 拉取，保证充值后即时更新。
export function BalanceBadge({ initial }: { initial: number }) {
  const [balance, setBalance] = useState(initial);
  useEffect(() => {
    let alive = true;
    fetch("/api/balance")
      .then((r) => r.json())
      .then((d) => {
        if (alive && typeof d.balance === "number") setBalance(d.balance);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
      <BadgeCheck size={15} /> 余额 {fmtMoney(balance)}
    </span>
  );
}
