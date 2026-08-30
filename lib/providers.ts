// 上游厂商路由：把请求里的 model id 映射到具体厂商与 OpenAI 兼容 / 原生端点。
// 上游密钥通过环境变量注入。缺失时调用方回落到模拟响应，保证离线可用。

export interface UpstreamTarget {
  provider: string;
  apiKey?: string;
  // OpenAI 兼容的 base（含 /v1），若该厂商提供兼容端点则直接转发
  openaiBase?: string;
  // 非 OpenAI 兼容厂商的原生端点（例如 Anthropic /v1/messages）
  nativeBase?: string;
  // 转发给上游时使用的 model id
  upstreamModel: string;
}

function env(name: string): string | undefined {
  const v = process.env[name];
  return v && v.trim().length > 0 ? v.trim() : undefined;
}

// 各厂商的默认 base（OpenAI 兼容优先）
const BASES = {
  openai: "https://api.openai.com/v1",
  deepseek: "https://api.deepseek.com/v1",
  alibaba: "https://dashscope.aliyuncs.com/compatible-mode/v1",
  moonshot: "https://api.moonshot.cn/v1",
  zhipu: "https://open.bigmodel.cn/api/paas/v4",
  xai: "https://api.x.ai/v1",
  bytedance: "https://ark.cn-beijing.volces.com/api/v3",
  google: "https://generativelanguage.googleapis.com/v1beta/openai",
} as const;

function resolveOpenAICompatible(
  provider: string,
  upstreamModel: string,
  envKey: string,
  defaultBase: string
): UpstreamTarget {
  return {
    provider,
    apiKey: env(envKey),
    openaiBase: env(`${provider.toUpperCase()}_BASE_URL`) ?? defaultBase,
    upstreamModel,
  };
}

// 模型 id → 上游目标。返回 undefined 表示未知模型。
export function resolveChatTarget(modelId: string): UpstreamTarget | undefined {
  const table: Record<string, UpstreamTarget> = {
    "gpt-4o-mini": resolveOpenAICompatible("openai", "gpt-4o-mini", "OPENAI_API_KEY", BASES.openai),
    "gpt-4o": resolveOpenAICompatible("openai", "gpt-4o", "OPENAI_API_KEY", BASES.openai),
    "gpt-5.5": resolveOpenAICompatible("openai", "gpt-5.5", "OPENAI_API_KEY", BASES.openai),
    "claude-sonnet-4": {
      provider: "anthropic",
      apiKey: env("ANTHROPIC_API_KEY"),
      nativeBase: env("ANTHROPIC_BASE_URL") ?? "https://api.anthropic.com",
      upstreamModel: "claude-sonnet-4-20250514",
    },
    "claude-opus-4-1": {
      provider: "anthropic",
      apiKey: env("ANTHROPIC_API_KEY"),
      nativeBase: env("ANTHROPIC_BASE_URL") ?? "https://api.anthropic.com",
      upstreamModel: "claude-opus-4-1-20250805",
    },
    "gemini-2.5-pro": resolveOpenAICompatible("google", "gemini-2.5-pro", "GOOGLE_API_KEY", BASES.google),
    "gemini-2.5-flash": resolveOpenAICompatible("google", "gemini-2.5-flash", "GOOGLE_API_KEY", BASES.google),
    "deepseek-chat": resolveOpenAICompatible("deepseek", "deepseek-chat", "DEEPSEEK_API_KEY", BASES.deepseek),
    "deepseek-r1": resolveOpenAICompatible("deepseek", "deepseek-r1", "DEEPSEEK_API_KEY", BASES.deepseek),
    "qwen3-max": resolveOpenAICompatible("alibaba", "qwen3-max", "ALIBABA_API_KEY", BASES.alibaba),
    "kimi-k2": resolveOpenAICompatible("moonshot", "kimi-k2", "MOONSHOT_API_KEY", BASES.moonshot),
    "glm-4.6": resolveOpenAICompatible("zhipu", "glm-4.6", "ZHIPU_API_KEY", BASES.zhipu),
    "grok-4": resolveOpenAICompatible("xai", "grok-4", "XAI_API_KEY", BASES.xai),
    "doubao-1.5-pro": resolveOpenAICompatible("bytedance", "doubao-1.5-pro", "BYTEDANCE_API_KEY", BASES.bytedance),
  };
  return table[modelId];
}

export const SITE_BASE = process.env.NEXT_PUBLIC_BASE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
