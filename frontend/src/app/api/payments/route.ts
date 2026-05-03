import { type NextRequest, NextResponse } from "next/server";

const API = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function POST(req: NextRequest) {
  if (!API) return NextResponse.json({ error: "No API URL configured" }, { status: 503 });
  const body = await req.json();
  const res = await fetch(`${API}/payments/initiate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
