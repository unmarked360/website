export type SubscribeState =
  | "pending"
  | "invalid"
  | "duplicate-safe"
  | "success"
  | "provider-failure"
  | "unconfigured"
  | "rate-limited"
  | "honeypot";

export type SubscribeResult = {
  ok: boolean;
  state: SubscribeState;
  message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export function resetRateLimitStore(): void {
  buckets.clear();
}

export function hashIdentifier(value: string): string {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

export function checkRateLimit(identifier: string, now = Date.now()): boolean {
  const key = hashIdentifier(identifier);
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_ATTEMPTS) return false;
  current.count += 1;
  return true;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email) && email.length <= 254;
}

export function newsletterConfigured(): boolean {
  return Boolean(
    process.env.BREVO_API_KEY?.trim() &&
    process.env.BREVO_LIST_ID?.trim() &&
    process.env.BREVO_DOI_TEMPLATE_ID?.trim(),
  );
}

export type SubscribeInput = {
  email?: unknown;
  consent?: unknown;
  company?: unknown;
  ip?: string;
};

export async function subscribe(
  input: SubscribeInput,
  fetchImpl: typeof fetch = fetch,
): Promise<SubscribeResult> {
  if (typeof input.company === "string" && input.company.trim() !== "") {
    return {
      ok: true,
      state: "honeypot",
      message: "If that address can be used, a confirmation email is on its way.",
    };
  }

  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const consent =
    input.consent === true || input.consent === "true" || input.consent === "on";

  if (!isValidEmail(email) || !consent) {
    return {
      ok: false,
      state: "invalid",
      message: "Enter a valid email and confirm consent before subscribing.",
    };
  }

  if (!checkRateLimit(input.ip || "unknown")) {
    return {
      ok: false,
      state: "rate-limited",
      message: "Too many attempts. Wait a few minutes and try again.",
    };
  }

  if (!newsletterConfigured()) {
    return {
      ok: false,
      state: "unconfigured",
      message: "Subscriptions are not configured on this edition.",
    };
  }

  const listId = Number(process.env.BREVO_LIST_ID);
  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

  try {
    const response = await fetchImpl(
      "https://api.brevo.com/v3/contacts/doubleOptinConfirmation",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          "api-key": process.env.BREVO_API_KEY as string,
        },
        body: JSON.stringify({
          email,
          includeListIds: [listId],
          templateId,
          redirectionUrl: `${siteUrl}/#newsletter`,
        }),
      },
    );

    if (response.status === 201) {
      return {
        ok: true,
        state: "success",
        message: "Check your inbox to confirm the subscription.",
      };
    }

    if (response.status === 204) {
      return {
        ok: true,
        state: "duplicate-safe",
        message: "If that address can be used, a confirmation email is on its way.",
      };
    }

    console.error(
      JSON.stringify({
        message: "brevo subscribe failed",
        status: response.status,
      }),
    );
    return {
      ok: false,
      state: "provider-failure",
      message: "The subscription service did not accept the request. Try again later.",
    };
  } catch {
    console.error(JSON.stringify({ message: "brevo subscribe network error" }));
    return {
      ok: false,
      state: "provider-failure",
      message: "The subscription service did not accept the request. Try again later.",
    };
  }
}
