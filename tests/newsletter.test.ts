import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { resetRateLimitStore, subscribe } from "../lib/newsletter";

afterEach(() => {
  resetRateLimitStore();
  delete process.env.BREVO_API_KEY;
  delete process.env.BREVO_LIST_ID;
  delete process.env.BREVO_DOI_TEMPLATE_ID;
});

describe("newsletter", () => {
  it("rejects an invalid email", async () => {
    const result = await subscribe({ email: "not-an-email", consent: true });
    assert.equal(result.state, "invalid");
    assert.equal(result.ok, false);
  });

  it("rejects a missing consent box", async () => {
    const result = await subscribe({ email: "reader@example.com", consent: false });
    assert.equal(result.state, "invalid");
  });

  it("does not call the provider when credentials are missing", async () => {
    let called = false;
    const result = await subscribe(
      { email: "reader@example.com", consent: true, ip: "test-ip" },
      (async () => {
        called = true;
        return new Response(null, { status: 500 });
      }) as typeof fetch,
    );
    assert.equal(called, false);
    assert.equal(result.state, "unconfigured");
  });

  it("maps a provider failure without claiming success", async () => {
    process.env.BREVO_API_KEY = "test-key";
    process.env.BREVO_LIST_ID = "12";
    process.env.BREVO_DOI_TEMPLATE_ID = "4";
    const result = await subscribe(
      { email: "reader@example.com", consent: true, ip: "provider-ip" },
      (async () => new Response("nope", { status: 500 })) as typeof fetch,
    );
    assert.equal(result.ok, false);
    assert.equal(result.state, "provider-failure");
  });

  it("treats a 204 provider response as duplicate-safe", async () => {
    process.env.BREVO_API_KEY = "test-key";
    process.env.BREVO_LIST_ID = "12";
    process.env.BREVO_DOI_TEMPLATE_ID = "4";
    const result = await subscribe(
      { email: "reader@example.com", consent: true, ip: "dup-ip" },
      (async () => new Response(null, { status: 204 })) as typeof fetch,
    );
    assert.equal(result.ok, true);
    assert.equal(result.state, "duplicate-safe");
  });
});
