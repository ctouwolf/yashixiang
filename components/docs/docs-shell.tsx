"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/site-logo";
import { Menu, X, ArrowRight, Code } from "@/components/icons";
import { DocsSidebar } from "./docs-sidebar";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col">
      {/* Docs top bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-lg text-zinc-600 hover:bg-zinc-100 lg:hidden"
              aria-label="打开目录"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
            <Logo href="/" size="sm" showSub={false} />
            <span className="hidden text-sm text-zinc-400 sm:inline">/ 文档中心</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/console/playground" className="hidden items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-900 sm:inline-flex">
              <Code size={15} /> 模型商城
            </Link>
            <Link
              href="/console"
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500"
            >
              进入控制台 <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-30 flex bg-zinc-900/20 lg:hidden" onClick={() => setOpen(false)}>
          <div className="w-72 max-w-[80%] overflow-y-auto border-r border-zinc-200 bg-white p-5 pt-20" onClick={(e) => e.stopPropagation()}>
            <DocsSidebar />
          </div>
          <div className="flex-1" />
        </div>
      )}

      <div className="mx-auto flex w-full max-w-[1400px] flex-1">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-zinc-200 px-4 py-8 lg:block">
          <DocsSidebar />
        </aside>
        <main className="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
