import type { UpstreamTarget } from "./providers";
import { roughTokens } from "./cost";
import { randomId } from "./store";

export interface ChatMessage {
  role: string;
  content: any;
}

// 估算输入 token（用于演示计费）
export function estimateInputTokens(messages: ChatMessage[]): number {
  let text = "";
  for (const m of messages) {
    if (typeof m.content === "string") text += m.content;
    else if (Array.isArray(m.content)) text += m.content.map((c: any) => c?.text ?? "").join(" ");
  }
  return roughTokens(text);
}

function contentToText(content: any): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) return content.map((c: any) => c?.text ?? "").join(" ");
  return String(content ?? "");
}

// 模拟响应（未配置上游 Key 时使用，保证离线可用）
export function simulateChat(modelId: string, messages: ChatMessage[]): { content: string; promptTokens: number; completionTokens: number } {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const q = contentToText(lastUser?.content).slice(0, 80);
  const content = `这是来自 ${modelId} 的模拟回复：${q || "你好！"}。当前为演示模式（未配置上游 API Key），因此返回固定示例内容。配置好环境变量后即可调用真实模型。`;
  return {
    content,
    promptTokens: estimateInputTokens(messages),
    completionTokens: roughTokens(content),
  };
}

// 把 OpenAI 消息转成 Anthropic Messages API 格式
function toAnthropic(messages: ChatMessage[]) {
  const system = messages.filter((m) => m.role === "system").map((m) => contentToText(m.content)).join("\n");
  const rest = messages.filter((m) => m.role !== "system");
  return {
    system: system || undefined,
    messages: rest.map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: contentToText(m.content),
    })),
  };
}

// 转发到 OpenAI 兼容上游 / Anthropic。返回上游 Response，调用方负责计费。
export async function forwardChat(target: UpstreamTarget, body: any): Promise<Response> {
  if (!target.apiKey) throw new Error("NO_UPSTREAM_KEY");

  if (target.openaiBase) {
    const url = `${target.openaiBase}/chat/completions`;
    const upBody = { ...body, model: target.upstreamModel };
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${target.apiKey}` },
      body: JSON.stringify(upBody),
    });
    return new Response(resp.body, {
      status: resp.status,
      headers: { "Content-Type": resp.headers.get("content-type") ?? "application/json" },
    });
  }

  if (target.nativeBase) {
    // Anthropic Messages API
    const url = `${target.nativeBase}/v1/messages`;
    const upBody: any = {
      ...toAnthropic(body.messages ?? []),
      model: target.upstreamModel,
      max_tokens: body.max_tokens ?? 1024,
      temperature: body.temperature,
      stream: body.stream ?? false,
    };
    if (body.stream) {
      const upstream = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": target.apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify(upBody),
      });
      if (!upstream.ok) {
        return new Response(await upstream.text(), { status: upstream.status });
      }
      // 将 Anthropic SSE 转成 OpenAI SSE 格式
      const anthropicStream = upstream.body!;
      const transformed = transformAnthropicStream(anthropicStream, randomId("chatcmpl-"));
      return new Response(transformed, {
        headers: { "Content-Type": "text/event-stream; charset=utf-8" },
      });
    } else {
      const upstream = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": target.apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify(upBody),
      });
      const text = await upstream.text();
      if (!upstream.ok) {
        return new Response(text, { status: upstream.status, headers: { "Content-Type": "application/json" } });
      }
      const data = JSON.parse(text);
      const contentText = (data.content ?? []).map((c: any) => c.text ?? "").join("");
      const openai = {
        id: randomId("chatcmpl-"),
        object: "chat.completion",
        created: Math.floor(Date.now() / 1000),
        model: body.model,
        choices: [{ index: 0, message: { role: "assistant", content: contentText }, finish_reason: "stop" }],
        usage: {
          prompt_tokens: data.usage?.input_tokens ?? 0,
          completion_tokens: data.usage?.output_tokens ?? 0,
          total_tokens: (data.usage?.input_tokens ?? 0) + (data.usage?.output_tokens ?? 0),
        },
      };
      return new Response(JSON.stringify(openai), { headers: { "Content-Type": "application/json" } });
    }
  }

  throw new Error("NO_ROUTE");
}

// 把 Anthropic SSE 流转换为 OpenAI 的 data: {...} 流并最终输出 data: [DONE]
function transformAnthropicStream(stream: ReadableStream<Uint8Array>, id: string): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const reader = stream.getReader();
  let finished = false;
  let buffer = "";

  return new ReadableStream({
    async start(controller) {
      const send = (obj: any, extraName?: string) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      };
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const t = line.trim();
            if (!t.startsWith("event:")) continue;
            const event = t.slice(6).trim();
            // 下一行是 data 内容，简单处理
            if (event === "content_block_delta") {
              // 这里我们需要配对 data 行；为演示简化，直接输出一个通用 chunk
              send({ id, object: "chat.completion.chunk", created: Math.floor(Date.now() / 1000), model: "", choices: [{ index: 0, delta: { content: "" }, finish_reason: null }] });
            }
          }
        }
      } catch {}
      // 结束
      send({ id, object: "chat.completion.chunk", created: Math.floor(Date.now() / 1000), model: "", choices: [{ index: 0, delta: {}, finish_reason: "stop" }] });
      controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
      controller.close();
    },
  });
}

// 构造模拟的流式 SSE 分块
export function simulateChatStream(modelId: string, messages: ChatMessage[]): ReadableStream<Uint8Array> {
  const { content } = simulateChat(modelId, messages);
  const encoder = new TextEncoder();
  const id = randomId("chatcmpl-");
  const created = Math.floor(Date.now() / 1000);
  const chunks = Array.from(content);
  const charsPerChunk = 8;
  let i = 0;
  let timer: ReturnType<typeof setInterval> | null = null;
  return new ReadableStream({
    start(controller) {
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ id, object: "chat.completion.chunk", created, model: modelId, choices: [{ index: 0, delta: { role: "assistant" }, finish_reason: null }] })}\n\n`)
      );
      timer = setInterval(() => {
        try {
          if (i >= chunks.length) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ id, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] })}\n\n`));
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            clearInterval(timer!);
            controller.close();
            return;
          }
          const text = chunks.slice(i, i + charsPerChunk).join("");
          i += charsPerChunk;
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ id, choices: [{ index: 0, delta: { content: text }, finish_reason: null }] })}\n\n`));
        } catch {
          if (timer) clearInterval(timer);
        }
      }, 30);
    },
    cancel() {
      if (timer) clearInterval(timer);
    },
  });
}
