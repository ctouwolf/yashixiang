import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "API 文档 · 鸭屎香",
    template: "%s · 鸭屎香",
  },
  description: "OpenAI 兼容的 AI 聚合 API，5 分钟即可接入。",
  keywords: [
    "AI 大模型聚合",
    "OpenAI 中转",
    "Claude API",
    "Gemini API",
    "DeepSeek API",
    "聚合 API",
    "AI 网关",
    "LLM Gateway",
    "API Aggregator",
  ],
  authors: [{ name: "YASHIXIANG AI" }],
  manifest: "/site.webmanifest",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-zinc-900">
        {children}
      </body>
    </html>
  );
}
