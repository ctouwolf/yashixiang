import { NextRequest } from "next/server";
import { authorize } from "@/lib/auth";
import { getModel } from "@/lib/models";
import { chargeUsage } from "@/lib/store";
import { createTask } from "@/lib/tasks";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const auth = await authorize(req);
  if (auth.error) return Response.json(auth.error.json, { status: auth.error.status });

  const body = await req.json().catch(() => ({}));
  const model = typeof body.model === "string" ? body.model : "sora-2-12s";
  const price = getModel(model)?.pricePerCall ?? 12;
  const chg = await chargeUsage(price, { source: "video", model });
  if (!chg.ok) return Response.json({ error: { message: "余额不足", type: "insufficient_quota" } }, { status: 402 });

  const task = createTask("video");
  return Response.json({ id: task.id, object: "video.task", status: task.status });
}
