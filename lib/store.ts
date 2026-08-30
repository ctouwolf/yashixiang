// 本地持久化存储（开发/演示）：JSON 文件存放密钥、余额与账本。
// 生产环境应替换为数据库（如 Postgres）并将密钥哈希存储。

import { promises as fs } from "fs";
import path from "path";

export interface ApiKey {
  id: string;
  key: string; // 明文，仅为演示；生产需哈希
  name: string;
  createdAt: number;
  revoked?: boolean;
}

export interface LedgerEntry {
  id: string;
  createdAt: number;
  type: "topup" | "usage" | "refund";
  amount: number; // CNY，正为入账、负为扣费
  source?: string; // 用途/说明
  balanceAfter: number;
  model?: string;
}

interface StoreShape {
  keys: ApiKey[];
  balance: number;
  ledger: LedgerEntry[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

const INITIAL: StoreShape = {
  keys: [],
  balance: 10,
  ledger: [],
};

let cache: StoreShape | null = null;

async function load(): Promise<StoreShape> {
  if (cache) return cache;
  let data: StoreShape;
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    data = { ...INITIAL, ...JSON.parse(raw) };
  } catch {
    data = structuredClone(INITIAL);
  }
  cache = data;
  return data;
}

async function save(store: StoreShape): Promise<void> {
  cache = store;
  // 若文件系统只读（如 serverless），降级为纯内存态，保证接口不报错。
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch {
    /* 忽略：仅内存态，冷启动后重置 */
  }
}

export function randomId(prefix = ""): string {
  const s = Math.random().toString(36).slice(2, 10);
  const t = Date.now().toString(36);
  return `${prefix}${t}${s}`;
}

function freshKey(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  const b64 = Buffer.from(bytes).toString("base64url");
  return `sk-jp-${b64}`;
}

export async function createApiKey(name: string): Promise<ApiKey> {
  const store = await load();
  const k: ApiKey = {
    id: randomId("key_"),
    key: freshKey(),
    name: name || "未命名",
    createdAt: Date.now(),
  };
  store.keys.unshift(k);
  await save(store);
  return k;
}

export async function listApiKeys(): Promise<ApiKey[]> {
  const store = await load();
  return store.keys;
}

export async function revokeApiKey(id: string): Promise<boolean> {
  const store = await load();
  const k = store.keys.find((x) => x.id === id);
  if (!k) return false;
  k.revoked = true;
  await save(store);
  return true;
}

export async function findApiKey(key: string): Promise<ApiKey | undefined> {
  const store = await load();
  return store.keys.find((k) => k.key === key && !k.revoked);
}

export async function getBalance(): Promise<number> {
  const store = await load();
  return store.balance;
}

export async function addBalance(amount: number, source: string): Promise<{ balance: number }> {
  const store = await load();
  if (amount <= 0) throw new Error("金额必须大于 0");
  store.balance += amount;
  store.ledger.unshift({
    id: randomId("txn_"),
    createdAt: Date.now(),
    type: "topup",
    amount,
    source,
    balanceAfter: store.balance,
  });
  await save(store);
  return { balance: store.balance };
}

export async function chargeUsage(
  cost: number,
  opts: { source?: string; model?: string } = {}
): Promise<{ balance: number; ok: boolean; reason?: string }> {
  const store = await load();
  if (store.balance < cost) {
    return { balance: store.balance, ok: false, reason: "INSUFFICIENT_BALANCE" };
  }
  store.balance -= cost;
  store.ledger.unshift({
    id: randomId("txn_"),
    createdAt: Date.now(),
    type: "usage",
    amount: -cost,
    source: opts.source ?? "API 调用",
    model: opts.model,
    balanceAfter: store.balance,
  });
  await save(store);
  return { balance: store.balance, ok: true };
}

export async function getLedger(limit = 30): Promise<LedgerEntry[]> {
  const store = await load();
  return store.ledger.slice(0, limit);
}

export async function resetStore(): Promise<void> {
  cache = structuredClone(INITIAL);
  await save(cache);
}
