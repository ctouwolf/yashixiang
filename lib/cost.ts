import { getModel } from "./models";

// 估算一次调用成本（CNY）。文本模型按 token 计，图像/视频按次计。
export function estimateTokenCost(modelId: string, promptTokens: number, completionTokens: number): number {
  const m = getModel(modelId);
  if (!m) return 0;
  if (m.pricePerCall != null) return m.pricePerCall;
  const input = (m.inputPrice ?? 0) * (promptTokens / 1e6);
  const output = (m.outputPrice ?? 0) * (completionTokens / 1e6);
  return Math.round((input + output) * 1e6) / 1e6;
}

// 粗略估算 token 数（按字符数；中文约 1 字 ≈ 1 token，英文 4 字符 ≈ 1 token）
export function roughTokens(text: string): number {
  if (!text) return 0;
  return Math.max(1, Math.round(text.length / 2));
}

export function fmtMoney(n: number): string {
  if (n === 0) return "¥0";
  if (n < 0.01) return `¥${n.toFixed(4)}`;
  if (n < 1) return `¥${n.toFixed(3)}`;
  return `¥${n.toFixed(2)}`;
}
