import Link from "next/link";
import { Logo } from "@/components/site-logo";
import { BalanceBadge } from "@/components/console/balance-badge";
import { getBalance } from "@/lib/store";
import { LayoutDashboard, Key, Play, Wallet } from "@/components/icons";

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/console", label: "概览", icon: LayoutDashboard },
  { href: "/console/playground", label: "在线试玩", icon: Play },
  { href: "/console/keys", label: "API 密钥", icon: Key },
  { href: "/console/topup", label: "充值", icon: Wallet },
];

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const balance = await getBalance();
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Logo href="/" size="sm" showSub={false} />
            <span className="hidden text-sm text-zinc-400 sm:inline">/ 控制台</span>
          </div>
          <div className="flex items-center gap-2">
            <BalanceBadge initial={balance} />
            <Link href="/docs" className="hidden text-sm text-zinc-600 hover:text-zinc-900 sm:inline">文档</Link>
            <Link href="/console/topup" className="rounded-lg bg-violet-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500">
              充值
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1">
        {/* Sidebar */}
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 border-r border-zinc-200 bg-white px-3 py-6 lg:block">
          <nav className="space-y-1">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900">
                <n.icon size={17} /> {n.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
