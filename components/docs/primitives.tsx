import Link from "next/link";
import type { SVGProps } from "react";
import { ArrowRight } from "@/components/icons";

export function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
      {children}
    </span>
  );
}

const GRADIENTS: Record<string, string> = {
  emerald: "from-emerald-500 to-cyan-500",
  violet: "from-violet-500 to-fuchsia-500",
  sky: "from-sky-500 to-indigo-500",
  rose: "from-rose-500 to-orange-400",
  amber: "from-amber-500 to-orange-500",
  pink: "from-pink-500 to-rose-500",
};

export function GradientIcon({
  gradient = "violet",
  icon: Icon,
  size = 18,
}: {
  gradient?: keyof typeof GRADIENTS;
  icon: (p: SVGProps<SVGSVGElement> & { size?: number }) => React.ReactNode;
  size?: number;
}) {
  const g = GRADIENTS[gradient] ?? GRADIENTS.violet;
  return (
    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${g} text-white`}>
      <Icon size={size} />
    </span>
  );
}

export function EntryCard({
  href,
  gradient,
  icon: Icon,
  title,
  desc,
}: {
  href: string;
  gradient?: keyof typeof GRADIENTS;
  icon: (p: SVGProps<SVGSVGElement> & { size?: number }) => React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:border-violet-300 hover:shadow-md"
    >
      <GradientIcon gradient={gradient} icon={Icon} />
      <h3 className="mt-3 flex items-center gap-1.5 font-semibold text-zinc-900">
        {title}
        <ArrowRight size={14} className="text-zinc-400 transition-all group-hover:translate-x-0.5 group-hover:text-violet-600" />
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{desc}</p>
    </Link>
  );
}

export function BaseInfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-zinc-100 py-3 last:border-0 sm:flex-row sm:gap-4">
      <dt className="w-28 shrink-0 text-sm font-medium text-zinc-500">{label}</dt>
      <dd className="text-sm text-zinc-800">{value}</dd>
    </div>
  );
}

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-bold text-zinc-900">
      {children}
    </h2>
  );
}

export function H3({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="mt-8 scroll-mt-24 text-lg font-semibold text-zinc-900">
      {children}
    </h3>
  );
}

export function H4({ children }: { children: React.ReactNode }) {
  return <h4 className="mt-6 text-base font-semibold text-zinc-900">{children}</h4>;
}

export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "warn" | "ok";
  title: string;
  children?: React.ReactNode;
}) {
  const styles = {
    info: "border-sky-200 bg-sky-50 text-sky-800",
    warn: "border-amber-200 bg-amber-50 text-amber-800",
    ok: "border-emerald-200 bg-emerald-50 text-emerald-800",
  }[tone];
  return (
    <div className={`my-4 rounded-lg border p-3 text-sm ${styles}`}>
      <span className="font-semibold">{title}</span>
      {children && <div className="mt-1 text-[13px] leading-relaxed opacity-90">{children}</div>}
    </div>
  );
}

export interface SpecRow {
  name: string;
  type?: string;
  required?: boolean | string;
  desc: React.ReactNode;
}

export function SpecTable({ rows, id }: { rows: SpecRow[]; id?: string }) {
  return (
    <div id={id} className="my-4 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-500">
          <tr>
            <th className="px-4 py-2.5 font-semibold">参数</th>
            <th className="px-4 py-2.5 font-semibold">类型</th>
            <th className="px-4 py-2.5 font-semibold">必填</th>
            <th className="px-4 py-2.5 font-semibold">说明</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="px-4 py-2.5 font-mono text-[13px] text-zinc-900">{r.name}</td>
              <td className="px-4 py-2.5 text-[13px] text-zinc-500">{r.type}</td>
              <td className="px-4 py-2.5 text-[13px] text-zinc-500">{r.required === true ? "是" : r.required || "否"}</td>
              <td className="px-4 py-2.5 text-[13px] leading-relaxed text-zinc-600">{r.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
