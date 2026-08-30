import { CodeBlock } from "@/components/code-block";
import { SectionBadge, H2, H3, SpecTable, Callout } from "@/components/docs/primitives";
import { getOrigin } from "@/lib/origin";

export default async function OpenaiPage() {
  const origin = await getOrigin();
  const base = `${origin}/v1`;

  const chatReq = `curl ${base}/chat/completions \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "system", "content": "你是一个简洁的助手。"},
      {"role": "user", "content": "用一句话介绍北京"}
    ],
    "temperature": 0.7,
    "max_tokens": 200,
    "stream": false
  }'`;

  const chatResp = `{
  "id": "chatcmpl-abc123",
  "object": "chat.completion",
  "created": 1700000000,
  "model": "gpt-4o-mini",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "北京是中国的首都，拥有 3000 多年历史的政治文化中心。"
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 25,
    "completion_tokens": 22,
    "total_tokens": 47
  }
}`;

  const chatStream = `data: {"id":"chatcmpl-abc","object":"chat.completion.chunk","created":1700000000,"model":"gpt-4o-mini","choices":[{"index":0,"delta":{"role":"assistant"},"finish_reason":null}]}

data: {"id":"chatcmpl-abc","choices":[{"index":0,"delta":{"content":"北京"},"finish_reason":null}]}

data: {"id":"chatcmpl-abc","choices":[{"index":0,"delta":{"content":"是"},"finish_reason":null}]}

...

data: {"id":"chatcmpl-abc","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}

data: [DONE]`;

  const imageReq = `curl ${base}/images/generations \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
    "model": "nano_banana_2",
    "prompt": "将参考图转换成油画风格",
    "aspect_ratio": "16:9",
    "reference_images": ["https://example.com/reference.jpg"]
  }'`;

  const imageTaskSubmit = `{
  "id": "task_xxxxxxxxxxxxx",
  "object": "image.task",
  "status": "queued"
}
// 提交后返回 task id，轮询查询结果：`;

  const imageTaskQuery = `curl ${base}/images/generations/task_xxxxxxxxxxxxx \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx"`;

  const imageResult = `{
  "id": "task_xxxxxxxxxxxxx",
  "status": "completed",
  "data": [
    { "url": "https://cdn.example.com/out.png", "b64_json": null }
  ]
}`;

  const imageEdit = `curl ${base}/images/edits \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -F "model=gpt-image-2" \\\\
  -F "prompt=把背景换成日落海边" \\\\
  -F "image=@input.png"`;

  const videoSubmit = `curl ${base}/videos \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
    "model": "sora-2-12s",
    "prompt": "一只猫在草地上奔跑，镜头跟随",
    "aspect_ratio": "16:9",
    "duration": 12
  }'`;

  const videoQuery = `curl ${base}/videos/task_xxxxxxxxxxxxx \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx"`;

  const videoStatus = `{
  "id": "task_xxxxxxxxxxxxx",
  "status": "running", // queued | running | completed | failed
  "progress": 45
}`;

  const parseReq = `curl ${base}/parse/shopee \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{"url": "https://shopee.com/product/12345"}'`;

  const parseResp = `{
  "code": 0,
  "data": {
    "title": "商品标题",
    "price": "39.90",
    "currency": "CNY",
    "images": ["https://.../1.jpg"],
    "platform": "shopee"
  }
}`;

  const embedReq = `curl ${base}/embeddings \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{"model": "text-embedding-3-small", "input": "鸭屎香 是一个 AI 聚合网关"}'`;

  const embedResp = `{
  "object": "list",
  "data": [
    { "object": "embedding", "index": 0, "embedding": [0.0123, -0.0456, ...] }
  ],
  "model": "text-embedding-3-small",
  "usage": { "prompt_tokens": 8, "total_tokens": 8 }
}`;

  const modelsResp = `{
  "object": "list",
  "data": [
    { "id": "gpt-4o-mini", "object": "model", "owned_by": "openai" },
    { "id": "claude-sonnet-4", "object": "model", "owned_by": "anthropic" },
    { "id": "deepseek-chat", "object": "model", "owned_by": "deepseek" }
  ]
}`;

  const platforms = [
    ["shopee", "🛒 虾皮 Shopee", "获取标题、价格、图片、销量等商品信息"],
    ["amazon", "📦 亚马逊 Amazon", "商品标题、价格、图片、评分"],
    ["xhs", "📕 小红书 XHS", "笔记解析、关键词搜索"],
    ["douyin", "🎵 抖音 Douyin", "作品信息、无水印视频地址、文案提取"],
    ["wechat-channels", "📹 视频号 Channels", "视频号作品信息"],
    ["instagram", "📷 Instagram", "帖子图片、视频、文案"],
  ];

  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <SectionBadge>API 参考</SectionBadge>
        <h1 className="text-3xl font-bold text-zinc-900">OpenAI 兼容 API</h1>
        <p className="max-w-2xl leading-relaxed text-zinc-600">
          100% 兼容 OpenAI 协议，所有官方 SDK 直接可用。只需替换 <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">base_url</code> 与{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">api_key</code>。
        </p>
      </header>

      {/* 通用约定 */}
      <section className="space-y-3">
        <H2>通用约定</H2>
        <div className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm sm:grid-cols-2">
          {[
            ["Base URL", <code key="b" className="font-mono text-sm">{base}</code>],
            ["鉴权头", <code key="a" className="font-mono text-xs">Authorization: Bearer sk-jp-xxx</code>],
            ["请求体", "application/json; charset=utf-8"],
            ["时区", "UTC（响应时间戳为秒级 Unix 时间）"],
            ["字符集", "UTF-8"],
            ["HTTP/2", "支持，自动协商"],
          ].map(([k, v]) => (
            <div key={k as string} className="border-b border-zinc-100 pb-2">
              <div className="text-xs text-zinc-500">{k as string}</div>
              <div className="mt-1 break-all text-sm text-zinc-800">{v as React.ReactNode}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-zinc-600">
          所有接口都需要在 <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs">Authorization</code> 头携带{" "}
          <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs">Bearer sk-jp-xxx</code> 鉴权。其余 HTTP 头与 OpenAI 一致，无需特殊配置。
        </p>
      </section>

      {/* 错误处理 */}
      <section className="space-y-3">
        <H2>错误处理</H2>
        <p className="text-sm text-zinc-600">所有错误均返回标准 OpenAI 错误体：</p>
        <CodeBlock code={`{
  "error": {
    "message": "API Key 不存在或已被删除",
    "type": "invalid_api_key",
    "code": null
  }
}`} />
        <H3>常见状态码</H3>
        <div className="grid gap-2 overflow-hidden rounded-xl border border-zinc-200 bg-white text-sm shadow-sm sm:grid-cols-2">
          {[
            ["200", "请求成功"],
            ["400", "请求参数错误"],
            ["401", "API Key 无效或缺失"],
            ["402", "余额不足"],
            ["403", "无权限访问该模型"],
            ["404", "接口或模型不存在"],
            ["429", "触发配额限制"],
            ["500/502/503", "上游或网关内部错误"],
          ].map(([c, m]) => (
            <div key={c} className="flex items-center gap-3 px-4 py-2.5">
              <code className="font-mono text-xs text-violet-600">{c}</code>
              <span className="text-zinc-600">{m}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Chat */}
      <section id="chat" className="scroll-mt-24 space-y-3">
        <H2>Chat Completions</H2>
        <p className="text-sm text-zinc-600">
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">POST {base}/chat/completions</code>
        </p>
        <SpecTable
          id="chat-params"
          rows={[
            { name: "model", type: "string", required: true, desc: "模型 ID，如 gpt-4o-mini / claude-sonnet-4" },
            { name: "messages", type: "array", required: true, desc: "对话消息，支持 system / user / assistant，可携带多模态图片" },
            { name: "stream", type: "boolean", required: "", desc: "是否启用流式 SSE 输出，默认 false" },
            { name: "temperature", type: "number", required: "", desc: "采样温度，0-2" },
            { name: "max_tokens", type: "number", required: "", desc: "最大输出 token 数" },
            { name: "tools", type: "array", required: "", desc: "Function Call 工具定义" },
          ]}
        />
        <H3>请求示例</H3>
        <CodeBlock code={chatReq} />
        <H3>响应示例（非流式）</H3>
        <CodeBlock code={chatResp} />
        <H3>响应示例（流式 SSE）</H3>
        <CodeBlock code={chatStream} />
        <H3>计费说明</H3>
        <Callout tone="info" title="按 token 计费">
          输入与输出 token 分别计价，不同模型单价不同。流式与非流式价格一致。
        </Callout>
      </section>

      {/* Images */}
      <section id="images" className="scroll-mt-24 space-y-3">
        <H2>Images Generations</H2>
        <p className="text-sm text-zinc-600">
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">POST {base}/images/generations</code> 兼容 DALL·E 协议，底层支持同步与异步任务（自动轮询）。
        </p>
        <H3>Nano Banana 2</H3>
        <SpecTable
          rows={[
            { name: "model", type: "string", required: true, desc: "nano_banana_2 / gpt-image-2 / dall-e-3" },
            { name: "prompt", type: "string", required: true, desc: "生成描述，文生图必填" },
            { name: "reference_images", type: "array", required: "", desc: "参考图 URL 列表，进行图生图" },
            { name: "aspect_ratio", type: "string", required: "", desc: "如 16:9 / 1:1 / 9:16" },
          ]}
        />
        <H3>请求示例</H3>
        <CodeBlock code={imageReq} />
        <H3>提交任务</H3>
        <CodeBlock code={imageTaskSubmit} />
        <H3>查询结果</H3>
        <CodeBlock code={imageTaskQuery} />
        <div className="mt-3">
          <CodeBlock code={imageResult} />
        </div>
        <H3>计费说明</H3>
        <Callout tone="info" title="按次计费">图像按次计费，生图（含异步任务）均按单次价格扣除。</Callout>
        <H3>Images Edits（图生图）</H3>
        <p className="text-sm text-zinc-600">使用 multipart/form-data 上传图片：</p>
        <CodeBlock code={imageEdit} />
      </section>

      {/* Videos */}
      <section id="videos" className="scroll-mt-24 space-y-3">
        <H2>Videos Generation（视频生成）</H2>
        <p className="text-sm text-zinc-600">
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">POST {base}/videos</code> 提交任务，返回 task id 后轮询查询。
        </p>
        <H3>① 提交任务</H3>
        <SpecTable
          rows={[
            { name: "model", type: "string", required: true, desc: "sora-2-12s / veo / omni" },
            { name: "prompt", type: "string", required: true, desc: "视频描述" },
            { name: "aspect_ratio", type: "string", required: "", desc: "如 16:9 / 9:16 / 1:1" },
            { name: "duration", type: "number", required: "", desc: "时长（秒），如 12" },
          ]}
        />
        <CodeBlock code={videoSubmit} />
        <H3>② 查询任务状态</H3>
        <CodeBlock code={videoQuery} />
        <div className="mt-3">
          <CodeBlock code={videoStatus} />
        </div>
        <H3>任务状态流转</H3>
        <p className="text-sm text-zinc-600">
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">queued → running → completed</code>（或 <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">failed</code>）
        </p>
        <H3>计费说明</H3>
        <Callout tone="info" title="按时长与模型计费">视频按每次生成计费，不同模型与时长单价不同。</Callout>
      </section>

      {/* Parse */}
      <section id="parse" className="scroll-mt-24 space-y-3">
        <H2>商品/社媒解析</H2>
        <p className="text-sm text-zinc-600">跨平台商品与内容数据提取，统一响应结构。</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {platforms.map(([id, label, desc]) => (
            <div key={id} className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
              <div className="font-medium text-zinc-900">{label}</div>
              <div className="mt-1 font-mono text-xs text-violet-600">{base}/parse/{id}</div>
              <div className="mt-1 text-sm text-zinc-600">{desc}</div>
            </div>
          ))}
        </div>
        <H3>请求示例</H3>
        <CodeBlock code={parseReq} />
        <div className="mt-3">
          <CodeBlock code={parseResp} />
        </div>
      </section>

      {/* Embeddings */}
      <section id="embeddings" className="scroll-mt-24 space-y-3">
        <H2>Embeddings</H2>
        <p className="text-sm text-zinc-600">
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">POST {base}/embeddings</code>
        </p>
        <CodeBlock code={embedReq} />
        <div className="mt-3">
          <CodeBlock code={embedResp} />
        </div>
      </section>

      {/* Models */}
      <section id="models" className="scroll-mt-24 space-y-3">
        <H2>列出可用模型</H2>
        <p className="text-sm text-zinc-600">
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">GET {base}/models</code> 返回当前全部可调用模型。
        </p>
        <CodeBlock code={modelsResp} />
        <Callout tone="ok" title="OpenAI 协议调用 Claude / Gemini / 国产模型">
          通过统一的 OpenAI 端点即可调用 Claude、Gemini、DeepSeek、Qwen、Kimi 等，无需切换 SDK 或请求格式。
        </Callout>
      </section>
    </div>
  );
}
