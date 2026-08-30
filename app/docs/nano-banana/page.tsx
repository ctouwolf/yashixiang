import { CodeBlock } from "@/components/code-block";
import { SectionBadge, H2, H3, SpecTable, Callout } from "@/components/docs/primitives";
import { getOrigin } from "@/lib/origin";

export default async function NanoBananaPage() {
  const origin = await getOrigin();
  const base = `${origin}/v1`;

  const genText = `curl ${base}/images/generations \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
    "model": "nano_banana_2",
    "prompt": "一只穿着黄色雨靴的小鸭子，站在开满樱花的街上",
    "aspect_ratio": "16:9"
  }'`;

  const genImg = `curl ${base}/images/generations \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
    "model": "nano_banana_2",
    "prompt": "把参考图转换成油画风格",
    "reference_images": ["https://example.com/reference.jpg"],
    "aspect_ratio": "1:1"
  }'`;

  const asyncTask = `{
  "id": "task_xxxxxxxxxxxxx",
  "object": "image.task",
  "status": "queued"
}`;

  const query = `curl ${base}/images/generations/task_xxxxxxxxxxxxx \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx"`;

  const result = `{
  "id": "task_xxxxxxxxxxxxx",
  "status": "completed",
  "data": [
    { "url": "https://cdn.example.com/out.png", "b64_json": null }
  ]
}`;

  const base64 = `curl ${base}/images/generations \\\\
  -H "Authorization: Bearer sk-jp-xxxxxxxxxxxxxxxxxxxxxxxx" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
    "model": "nano_banana_2",
    "prompt": "极简风格的茶杯",
    "response_format": "b64_json"
  }'`;

  const py = `from openai import OpenAI
client = OpenAI(api_key="sk-jp-xxx", base_url="${base}")

resp = client.images.generate(
    model="nano_banana_2",
    prompt="月光下的森林小屋",
    n=1,
)
print(resp.data[0].url)  # 或 resp.data[0].b64_json`;

  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <SectionBadge>API 参考</SectionBadge>
        <h1 className="text-3xl font-bold text-zinc-900">Nano Banana 2</h1>
        <p className="max-w-2xl leading-relaxed text-zinc-600">
          Google 明星生图模型，支持<strong className="text-zinc-900">文生图、图生图、参考图</strong>，风格一致性强。底层通过 OpenAI 兼容接口，自动处理同步与异步任务。
        </p>
      </header>

      <section className="space-y-3">
        <H2>基本用法</H2>
        <SpecTable
          rows={[
            { name: "model", type: "string", required: true, desc: "nano_banana_2" },
            { name: "prompt", type: "string", required: true, desc: "生成描述，文生图必填" },
            { name: "reference_images", type: "array", required: "", desc: "参考图 URL，用于图生图 / 风格一致" },
            { name: "aspect_ratio", type: "string", required: "", desc: "16:9 / 1:1 / 9:16 / 4:3 / 3:4" },
            { name: "response_format", type: "string", required: "", desc: "url 或 b64_json" },
          ]}
        />
        <H3>文生图</H3>
        <CodeBlock code={genText} />
        <H3>图生图 / 参考图</H3>
        <CodeBlock code={genImg} />
      </section>

      <section className="space-y-3">
        <H2>异步任务</H2>
        <p className="text-sm text-zinc-600">提交任务返回 task id，调用方代码与同步完全一致，底层自动轮询。</p>
        <H3>提交任务</H3>
        <CodeBlock code={asyncTask} />
        <H3>查询结果</H3>
        <CodeBlock code={query} />
        <div className="mt-3">
          <CodeBlock code={result} />
        </div>
      </section>

      <section className="space-y-3">
        <H2>Base64 返回</H2>
        <p className="text-sm text-zinc-600">设置 <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">response_format=b64_json</code> 直接返回图片二进制数据：</p>
        <CodeBlock code={base64} />
      </section>

      <section className="space-y-3">
        <H2>SDK 调用</H2>
        <CodeBlock code={py} />
        <Callout tone="info" title="计费说明">图像按次计费，nano_banana_2 单次 ¥0.9（以官网价格为准）。</Callout>
      </section>
    </div>
  );
}
