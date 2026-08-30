import { NextRequest, NextResponse } from "next/server";
import { listApiKeys, createApiKey, revokeApiKey } from "@/lib/store";

export const runtime = "nodejs";

export async function GET() {
  const keys = await listApiKeys();
  // 列表中不返回完整密钥，仅做脱敏展示
  const masked = keys.map((k) => ({
    ...k,
    keyMasked: `${k.key.slice(0, 8)}········${k.key.slice(-4)}`,
    key: undefined as string | undefined,
  }));
  return NextResponse.json({ keys: masked });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const name = typeof body.name === "string" ? body.name : "未命名";
  const k = await createApiKey(name);
  return NextResponse.json({ key: k.key, id: k.id, name: k.name });
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ ok: false, error: "缺少 id" }, { status: 400 });
  const ok = await revokeApiKey(id);
  return NextResponse.json({ ok });
}
