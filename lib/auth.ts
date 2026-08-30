import { findApiKey, type ApiKey } from "./store";

export interface AuthError {
  status: number;
  json: { error: { message: string; type: string; code: string | null } };
}

export interface AuthResult {
  key?: ApiKey;
  error?: AuthError;
}

// 从 Authorization: Bearer sk-jp-xxx 中解析并校验密钥。
export async function authorize(req: Request): Promise<AuthResult> {
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) {
    return {
      error: {
        status: 401,
        json: { error: { message: "缺少 Authorization: Bearer sk-jp-xxx", type: "unauthorized", code: null } },
      },
    };
  }
  const key = await findApiKey(token);
  if (!key) {
    return {
      error: {
        status: 401,
        json: { error: { message: "API Key 不存在或已被删除", type: "invalid_api_key", code: null } },
      },
    };
  }
  return { key };
}

export function openAIError(status: number, type: string, message: string, code: string | null = null): AuthError {
  return {
    status,
    json: { error: { message, type, code } },
  };
}
