import { NextRequest } from "next/server";
import { authorize } from "@/lib/auth";
import { getModel } from "@/lib/models";
import { chargeUsage } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const auth = await authorize(req);
  if (auth.error) return Response.json(auth.error.json, { status: auth.error.status });

  let body: any = {};
  try {
    body = await req.json();
  } catch {
    try {
      const fd = await req.formData();
      body = Object.fromEntries(fd.entries());
    } catch {
      body = {};
    }
  }
  const model = typeof body.model === "string" ? body.model : "gpt-image-2";
  const price = getModel(model)?.pricePerCall ?? 2;
  const chg = await chargeUsage(price, { source: "image-edit", model });
  if (!chg.ok) return Response.json({ error: { message: "余额不足", type: "insufficient_quota" } }, { status: 402 });

  const id = `img_${Math.random().toString(36).slice(2)}`;
  return Response.json({
    id,
    object: "image.edit",
    created: Math.floor(Date.now() / 1000),
    data: [{ url: "https://placehold.co/1024x1024/fuchsia/white?text=Edit", b64_json: null }],
  });
}
