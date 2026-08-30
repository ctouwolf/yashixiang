import { NextRequest } from "next/server";
import { authorize } from "@/lib/auth";
import { getModel } from "@/lib/models";
import { roughTokens, estimateTokenCost } from "@/lib/cost";
import { chargeUsage } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const auth = await authorize(req);
  if (auth.error) return Response.json(auth.error.json, { status: auth.error.status });

  const body = await req.json().catch(() => ({}));
  const model = typeof body.model === "string" ? body.model : "text-embedding-3-small";
  const input = body.input;
  const texts = Array.isArray(input) ? input.map((x: any) => (typeof x === "string" ? x : x?.text ?? "")) : [String(input ?? "")];

  const meta = getModel(model);
  const tokenCount = texts.reduce((s, t) => s + roughTokens(t), 0);
  const cost = estimateTokenCost(model, tokenCount, 0);
  if (meta?.pricePerCall != null) {
    const chg = await chargeUsage(meta.pricePerCall, { source: "embeddings", model });
    if (!chg.ok) return Response.json({ error: { message: "余额不足", type: "insufficient_quota" } }, { status: 402 });
  } else {
    const chg = await chargeUsage(cost, { source: "embeddings", model });
    if (!chg.ok) return Response.json({ error: { message: "余额不足", type: "insufficient_quota" } }, { status: 402 });
  }

  // 用输入文本的哈希构造一个稳定的 1536 维向量（演示）
  const vec = new Array(1536).fill(0);
  texts.forEach((t, idx) => {
    let h = 0;
    for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0;
    const seed = Math.abs(h) + idx;
    vec[seed % 1536] = (seed / 1536) % 1;
    vec[(seed + 7) % 1536] = (-seed / 1536) % 1;
  });

  const data = texts.map((_, i) => ({ object: "embedding", index: i, embedding: vec }));
  return Response.json({ object: "list", data, model, usage: { prompt_tokens: tokenCount, total_tokens: tokenCount } });
}
