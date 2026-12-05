"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setStatus("idle");
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "ok" : "err");
      if (res.ok) form.reset();
    } catch {
      setStatus("err");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="site-footer__form" onSubmit={onSubmit}>
      <label htmlFor="email" className="site-footer__label">
        Get new challenges by email
      </label>
      <div className="site-footer__fields">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          placeholder="you@email.com"
          disabled={pending}
        />
        <button type="submit" disabled={pending}>
          Join
        </button>
      </div>
      {status === "ok" ? (
        <p className="site-footer__status">You are on the list.</p>
      ) : null}
      {status === "err" ? (
        <p className="site-footer__status" role="alert">
          Could not join. Try again.
        </p>
      ) : null}
    </form>
  );
}
