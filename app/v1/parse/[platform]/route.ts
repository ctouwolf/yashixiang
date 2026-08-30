import { NextRequest } from "next/server";
import { authorize } from "@/lib/auth";
import { chargeUsage } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PLATFORMS = ["shopee", "amazon", "xhs", "douyin", "wechat-channels", "instagram"] as const;

export async function POST(req: NextRequest, { params }: { params: Promise<{ platform: string }> }) {
  const auth = await authorize(req);
  if (auth.error) return Response.json(auth.error.json, { status: auth.error.status });

  const { platform } = await params;
  if (!(PLATFORMS as readonly string[]).includes(platform)) {
    return Response.json({ error: { message: `不支持的平台: ${platform}`, type: "unsupported_platform" } }, { status: 404 });
  }

  const body = await req.json().catch(() => ({}));
  const url = typeof body.url === "string" ? body.url : "https://example.com/item";

  // 解析接口按次计费
  const price = 0.1;
  const chg = await chargeUsage(price, { source: `parse:${platform}`, model: platform });
  if (!chg.ok) return Response.json({ error: { message: "余额不足", type: "insufficient_quota" } }, { status: 402 });

  const info = {
    shopee: { title: "虾皮商品标题", price: "39.90", currency: "CNY", images: ["https://placehold.co/600x600"] },
    amazon: { title: "Amazon Product Title", price: "$29.99", currency: "USD", images: ["https://placehold.co/600x600"] },
    xhs: { title: "小红书笔记标题", desc: "笔记正文内容…", author: "博主昵称", images: ["https://placehold.co/600x600"] },
    douyin: { title: "抖音作品", desc: "作品文案", videoUrl: "https://placehold.co/720x1280.mp4" },
    "wechat-channels": { title: "视频号作品", desc: "内容描述", videoUrl: "https://placehold.co/720x1280.mp4" },
    instagram: { title: "Instagram Post", desc: "帖子文案", images: ["https://placehold.co/600x600"] },
  } as Record<string, any>;

  return Response.json({
    code: 0,
    message: "ok",
    data: { ...info[platform], url, platform },
  });
}
