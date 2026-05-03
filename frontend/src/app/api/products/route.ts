import { type NextRequest, NextResponse } from "next/server";

const API = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function GET(req: NextRequest) {
  if (!API) return NextResponse.json({ error: "No API URL configured" }, { status: 503 });
  const url = `${API}/products${req.nextUrl.search}`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
