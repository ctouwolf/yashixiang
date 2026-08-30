import Link from "next/link";
import { getBalance, listApiKeys, getLedger } from "@/lib/store";
import { fmtMoney } from "@/lib/cost";
import { Key, Wallet, Gauge, ArrowRight } from "@/components/icons";

export default async function ConsoleOverview() {
  const [balance, keys, ledger] = await Promise.all([getBalance(), listApiKeys(), getLedger(60)]);
  const active = keys.filter((k) => !k.revoked).length;
  const startToday = new Date();
  startToday.setHours(0, 0, 0, 0);
  const todayUsage = ledger.filter((l) => l.type === "usage" && l.createdAt >= startToday.getTime()).length;

  const stats = [
    { label: "账户余额", value: fmtMoney(balance), icon: Wallet, tone: "text-emerald-600" },
    { label: "有效密钥", value: `${active} 个`, icon: Key, tone: "text-violet-600" },
    { label: "今日调用", value: `${todayUsage} 次`, icon: Gauge, tone: "text-sky-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">概览</h1>
        <p className="mt-1 text-sm text-zinc-500">管理你的 API 密钥、余额与调用明细。</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-500">{s.label}</span>
              <s.icon size={18} className={s.tone} />
            </div>
            <div className="mt-2 text-2xl font-bold text-zinc-900">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
          <h2 className="font-semibold text-zinc-900">最近消费明细</h2>
        </div>
        {ledger.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-zinc-400">暂无消费记录，去<span className="text-violet-600">在线试玩</span>发起一次调用吧。</p>
        ) : (
          <ul className="divide-y divide-zinc-100">
            {ledger.map((l) => (
              <li key={l.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <div className="text-sm font-medium text-zinc-900">{l.source}</div>
                  <div className="text-xs text-zinc-400">{new Date(l.createdAt).toLocaleString("zh-CN")}{l.model ? ` · ${l.model}` : ""}</div>
                </div>
                <span className={`text-sm font-semibold ${l.amount >= 0 ? "text-emerald-600" : "text-zinc-600"}`}>
                  {l.amount >= 0 ? "+" : ""}{fmtMoney(l.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/console/playground" className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:border-violet-300 hover:shadow-md">
          <div>
            <div className="font-semibold text-zinc-900">在线试玩</div>
            <div className="mt-0.5 text-sm text-zinc-500">无需写代码，直接在浏览器调用任意模型</div>
          </div>
          <ArrowRight size={16} className="text-zinc-400 group-hover:text-violet-600" />
        </Link>
        <Link href="/console/keys" className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:border-violet-300 hover:shadow-md">
          <div>
            <div className="font-semibold text-zinc-900">创建 API Key</div>
            <div className="mt-0.5 text-sm text-zinc-500">一个 sk-jp- 密钥调用全部模型</div>
          </div>
          <ArrowRight size={16} className="text-zinc-400 group-hover:text-violet-600" />
        </Link>
      </div>
    </div>
  );
}
