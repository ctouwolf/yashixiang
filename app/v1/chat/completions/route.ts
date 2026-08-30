import { NextRequest } from "next/server";
import { authorize } from "@/lib/auth";
import { resolveChatTarget } from "@/lib/providers";
import { estimateInputTokens, simulateChat, simulateChatStream, forwardChat } from "@/lib/upstream";
import { estimateTokenCost } from "@/lib/cost";
import { chargeUsage } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const auth = await authorize(req);
  if (auth.error) {
    return Response.json(auth.error.json, { status: auth.error.status });
  }

  const body = await req.json().catch(() => ({}));
  const model = typeof body.model === "string" ? body.model : "";
  const target = resolveChatTarget(model);
  if (!target) {
    return Response.json(
      { error: { message: `模型 ${model || "(空)"} 不存在或未开放`, type: "model_not_found", code: null } },
      { status: 404 }
    );
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const stream = !!body.stream;
  const inputTokens = estimateInputTokens(messages);

  // 真实上游转发（若已配置上游 Key）
  if (target.apiKey) {
    try {
      const upstream = await forwardChat(target, body);
      if (upstream.ok) {
        // 按估算 token 计费（演示）
        const cost = estimateTokenCost(model, inputTokens, inputTokens);
        await chargeUsage(cost, { source: "chat（上游）", model });
        return upstream;
      }
      // 上游返回错误则透传
      return upstream;
    } catch {
      // 上游调用失败，回落到模拟
    }
  }

  // 模拟响应
  const sim = simulateChat(model, messages);
  const cost = estimateTokenCost(model, sim.promptTokens, sim.completionTokens);
  const chg = await chargeUsage(cost, { source: "chat（模拟）", model });
  if (!chg.ok) {
    return Response.json(
      { error: { message: "余额不足，请先充值", type: "insufficient_quota", code: "insufficient_balance" } },
      { status: 402 }
    );
  }

  if (stream) {
    return new Response(simulateChatStream(model, messages), {
      headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache" },
    });
  }

  return Response.json({
    id: `chatcmpl-${Math.random().toString(36).slice(2)}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [
      {
        index: 0,
        message: { role: "assistant", content: sim.content },
        finish_reason: "stop",
      },
    ],
    usage: {
      prompt_tokens: sim.promptTokens,
      completion_tokens: sim.completionTokens,
      total_tokens: sim.promptTokens + sim.completionTokens,
    },
  });
}
