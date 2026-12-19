"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type Props = {
  mode: "live" | "preview" | "hidden";
};

export function NewsletterForm({ mode }: Props) {
  const [status, setStatus] = useState<string>("");
  const [pending, setPending] = useState(false);

  if (mode === "hidden") return null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode !== "live") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        body: data,
      });
      const result = (await response.json()) as { message?: string };
      setStatus(result.message || "The subscription could not be completed.");
      if (response.ok) form.reset();
    } catch {
      setStatus(
        "The subscription service did not accept the request. Try again later.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-heading">
      <p className="meta">Newsletter</p>
      <h2 id="newsletter-heading" className="section-title landing-section-title">
        Discover the game differently.
      </h2>
      <p>
        A short note when UNMARKED publishes. Confirm from your inbox before anything is
        sent.
      </p>
      {mode === "preview" ? (
        <p className="meta">
          Signup is visible here and stays disabled until Brevo credentials are
          configured.
        </p>
      ) : null}
      <form onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="company">
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          className="honeypot"
        />
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={mode !== "live" || pending}
        />
        <label className="consent">
          <input
            type="checkbox"
            name="consent"
            value="true"
            required
            disabled={mode !== "live" || pending}
          />
          <span>
            I agree to receive UNMARKED emails and have read the{" "}
            <Link href="/privacy">privacy note</Link>.
          </span>
        </label>
        <button className="touch" type="submit" disabled={mode !== "live" || pending}>
          {pending ? "Sending…" : "Subscribe"}
        </button>
      </form>
      <p className="meta" role="status" aria-live="polite">
        {status}
      </p>
    </section>
  );
}
