import { NextRequest } from "next/server";
import { authorize } from "@/lib/auth";
import { MODELS } from "@/lib/models";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await authorize(req);
  if (auth.error) return Response.json(auth.error.json, { status: auth.error.status });

  const data = MODELS.map((m) => ({
    id: m.id,
    object: "model",
    owned_by: m.provider.toLowerCase(),
    created: 1700000000,
    type: m.type,
  }));
  return Response.json({ object: "list", data });
}
