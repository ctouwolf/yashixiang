import { headers } from "next/headers";

// 动态获取请求的 origin，用于代码示例里展示真实的 gateway 地址。
export async function getOrigin(): Promise<string> {
  try {
    const h = await headers();
    const host = h.get("host") ?? "localhost:3000";
    const proto = h.get("x-forwarded-proto") ?? "http";
    return `${proto}://${host}`;
  } catch {
    return "https://xjjuhe.site";
  }
}
