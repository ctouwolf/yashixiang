"use client";

import { useState } from "react";
import { tokenize } from "@/lib/highlight";
import { Copy, Check } from "./icons";

export interface CodeTab {
  label: string;
  code: string;
  lang?: string;
}

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          /* ignore */
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 ${className ?? ""}`}
    >
      {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
      {copied ? "已复制" : "复制"}
    </button>
  );
}

export function CodeBlock({ tabs, code, lang, className }: { tabs?: CodeTab[]; code?: string; lang?: string; className?: string }) {
  const list: CodeTab[] = tabs ?? [{ label: lang ?? "code", code: code ?? "", lang }];
  const [active, setActive] = useState(0);
  const current = list[active];
  const tokens = tokenize(current.code);
  const single = list.length === 1;

  return (
    <div className={`overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 text-zinc-100 ${className ?? ""}`}>
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
        {single ? (
          <span className="text-xs font-medium text-zinc-400">{current.label}</span>
        ) : (
          <div className="flex gap-1">
            {list.map((t, i) => (
              <button
                key={t.label}
                onClick={() => setActive(i)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  i === active ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
        <CopyButton text={current.code} />
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code>
          {tokens.map((t, i) =>
            t.cls ? (
              <span key={i} className={t.cls}>{t.text}</span>
            ) : (
              <span key={i}>{t.text}</span>
            )
          )}
        </code>
      </pre>
    </div>
  );
}
