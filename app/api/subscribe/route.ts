import { NextResponse } from "next/server";
import { subscribe } from "@/lib/newsletter";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  let payload: Record<string, unknown> = {};

  if (contentType.includes("application/json")) {
    payload = (await request.json()) as Record<string, unknown>;
  } else {
    const form = await request.formData();
    payload = Object.fromEntries(form.entries());
  }

  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  const result = await subscribe({
    email: payload.email,
    consent: payload.consent,
    company: payload.company,
    ip,
  });

  const status =
    result.state === "invalid"
      ? 400
      : result.state === "rate-limited"
        ? 429
        : result.state === "unconfigured"
          ? 503
          : result.state === "provider-failure"
            ? 502
            : 200;

  return NextResponse.json(result, { status });
}
