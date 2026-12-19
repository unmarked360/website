import { NextResponse } from "next/server";
import { getMoreStories } from "@/lib/content";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const offset = Math.max(0, Number(url.searchParams.get("offset") || "0") || 0);
  const limit = Math.min(
    12,
    Math.max(1, Number(url.searchParams.get("limit") || "6") || 6),
  );
  const items = await getMoreStories(offset, limit);
  return NextResponse.json({ items });
}
