// 模型目录：把各大厂商的模型整合进统一目录，供文档页、模型列表、控制台试玩使用。
// 价格单位为人民币（CNY），按 1M token 计（文本）或按次（图像/视频）。

export type ModelType = "chat" | "image" | "video" | "embed" | "parse" | "digital-human";

export interface ModelEntry {
  id: string;
  name: string;
  provider: string;
  type: ModelType;
  description: string;
  inputPrice?: number; // CNY per 1M input tokens
  outputPrice?: number; // CNY per 1M output tokens
  pricePerCall?: number; // CNY per call (image/video)
  tags?: string[];
}

export const PROVIDERS = [
  "OpenAI",
  "Anthropic",
  "Google",
  "DeepSeek",
  "Alibaba",
  "Moonshot",
  "Zhipu",
  "xAI",
  "ByteDance",
] as const;

export const MODELS: ModelEntry[] = [
  // --- Chat ---
  { id: "gpt-4o-mini", name: "GPT-4o mini", provider: "OpenAI", type: "chat", description: "OpenAI 轻量对话模型，速度快、成本低，适合大多数场景。", inputPrice: 0.6, outputPrice: 2.4 },
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", type: "chat", description: "OpenAI 多模态旗舰模型，支持文本/图像/音频输入。", inputPrice: 7, outputPrice: 21 },
  { id: "gpt-5.5", name: "GPT-5.5", provider: "OpenAI", type: "chat", description: "OpenAI 新一代旗舰推理模型，复杂任务表现优秀。", inputPrice: 25, outputPrice: 88 },
  { id: "claude-sonnet-4", name: "Claude Sonnet 4", provider: "Anthropic", type: "chat", description: "Anthropic 平衡型模型，长文本与代码能力强。", inputPrice: 22, outputPrice: 96 },
  { id: "claude-opus-4-1", name: "Claude Opus 4.1", provider: "Anthropic", type: "chat", description: "Anthropic 顶级模型，复杂推理与创作首选。", inputPrice: 88, outputPrice: 268 },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", provider: "Google", type: "chat", description: "Google 多模态旗舰，超长上下文与强推理。", inputPrice: 14, outputPrice: 56 },
  { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", provider: "Google", type: "chat", description: "Google 高速模型，低延迟、性价比高。", inputPrice: 5, outputPrice: 30 },
  { id: "deepseek-chat", name: "DeepSeek V3", provider: "DeepSeek", type: "chat", description: "国产开源旗舰，兼顾能力与成本。", inputPrice: 4, outputPrice: 16 },
  { id: "deepseek-r1", name: "DeepSeek R1", provider: "DeepSeek", type: "chat", description: "深度思考推理模型，数学与代码场景突出。", inputPrice: 8, outputPrice: 24 },
  { id: "qwen3-max", name: "Qwen3 Max", provider: "Alibaba", type: "chat", description: "通义千问旗舰，中文与多语言能力强。", inputPrice: 10, outputPrice: 40 },
  { id: "kimi-k2", name: "Kimi K2", provider: "Moonshot", type: "chat", description: "Moonshot 长上下文模型，百万级别窗口。", inputPrice: 12, outputPrice: 48 },
  { id: "glm-4.6", name: "GLM-4.6", provider: "Zhipu", type: "chat", description: "智谱新一代对话模型，工具调用稳定。", inputPrice: 7, outputPrice: 35 },
  { id: "grok-4", name: "Grok 4", provider: "xAI", type: "chat", description: "xAI 旗舰，实时知识与强推理。", inputPrice: 18, outputPrice: 72 },
  { id: "doubao-1.5-pro", name: "Doubao 1.5 Pro", provider: "ByteDance", type: "chat", description: "豆包旗舰，多模态中文场景好用。", inputPrice: 3, outputPrice: 12 },

  // --- Image ---
  { id: "dall-e-3", name: "DALL·E 3", provider: "OpenAI", type: "image", description: "OpenAI 文生图，兼容 DALL·E 协议。", pricePerCall: 0.35 },
  { id: "gpt-image-2", name: "GPT Image 2", provider: "OpenAI", type: "image", description: "OpenAI 新一代多模态绘图，支持参考图与一致风格。", pricePerCall: 2 },
  { id: "nano_banana_2", name: "Nano Banana 2", provider: "Google", type: "image", description: "Google 明星生图模型，文生图/图生图/参考图一致性强。", pricePerCall: 0.9 },

  // --- Video ---
  { id: "veo", name: "Veo", provider: "Google", type: "video", description: "Google 视频生成，高质量动态画面。", pricePerCall: 6 },
  { id: "sora-2-12s", name: "Sora 2 · 12s", provider: "OpenAI", type: "video", description: "OpenAI 视频生成，12 秒长镜头。", pricePerCall: 12 },
  { id: "omni", name: "Omni", provider: "ByteDance", type: "video", description: "豆包视频生成，支持参考图与首尾帧。", pricePerCall: 8 },

  // --- Embed ---
  { id: "text-embedding-3-small", name: "Text Embedding 3 Small", provider: "OpenAI", type: "embed", description: "OpenAI 向量模型，检索与 RAG 场景。", inputPrice: 0.15, outputPrice: 0 },
];

export function getModel(id: string): ModelEntry | undefined {
  return MODELS.find((m) => m.id === id);
}

export function modelsByType(type: ModelType): ModelEntry[] {
  return MODELS.filter((m) => m.type === type);
}
