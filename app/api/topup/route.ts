import { NextRequest, NextResponse } from "next/server";
import { addBalance } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const amount = Number(body.amount);
  if (!amount || amount <= 0) {
    return NextResponse.json({ ok: false, error: "金额必须大于 0" }, { status: 400 });
  }
  // 演示环境直接入账；生产应在银行/支付回调中验证后入账
  const source = typeof body.source === "string" ? body.source : "充值";
  const { balance } = await addBalance(amount, source);
  return NextResponse.json({ ok: true, balance });
}
