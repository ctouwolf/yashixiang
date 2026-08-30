import { NextResponse } from "next/server";
import { getBalance } from "@/lib/store";

export const runtime = "nodejs";

export async function GET() {
  const balance = await getBalance();
  return NextResponse.json({ balance });
}
