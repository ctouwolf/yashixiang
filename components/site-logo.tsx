import Link from "next/link";
import { Sparkles } from "./icons";

// 品牌 Logo：鸭屎香 · YASHIXIANG AI
export function Logo({ href = "/", size = "md", showSub = true }: { href?: string; size?: "sm" | "md"; showSub?: boolean }) {
  const box = size === "sm" ? "w-8 h-8" : "w-9 h-9";
  const title = size === "sm" ? "text-sm" : "text-base";
  return (
    <Link href={href} className="flex items-center gap-2.5 shrink-0">
      <span className={`${box} grid place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-sm`}>
        <Sparkles size={size === "sm" ? 16 : 18} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`${title} font-bold tracking-tight text-zinc-900`}>鸭屎香</span>
        {showSub && <span className="text-[11px] font-medium text-zinc-400 tracking-wide mt-0.5">YASHIXIANG AI</span>}
      </span>
    </Link>
  );
}
