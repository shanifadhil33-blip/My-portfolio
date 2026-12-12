"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Check, Loader2, Star } from "lucide-react";
import { REVIEW_LIMITS, type ReviewField } from "@/lib/reviews";

const RATING_WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

type Status = "idle" | "sending" | "done";

function controlClass(invalid: boolean) {
  return `field mt-2 w-full min-h-12 rounded-xl border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted/70 ${invalid ? "is-invalid border-foreground/50" : "border-border"}`;
}

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [badField, setBadField] = useState<ReviewField | null>(null);
  const openedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  const shown = hover || rating;

  // When the form appeared. The server drops anything sent within two seconds of that: only bots are that fast.
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const text = (key: string) => (typeof data.get(key) === "string" ? (data.get(key) as string) : "");
    setError("");
    setBadField(null);
    if (!rating) {
      setError("Choose a star rating.");
      setBadField("rating");
      formRef.current?.querySelector<HTMLInputElement>('input[name="rating"]')?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          rating,
          name: text("name"),
          role: text("role"),
          body: text("body"),
          website: text("website"),
          openedAt: openedAt.current,
        }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string; field?: ReviewField } | null;
      if (response.ok && result?.ok) {
        setStatus("done");
        return;
      }
      setError(result?.error ?? "The review could not be sent. Try again.");
      if (result?.field) {
        setBadField(result.field);
        formRef.current?.querySelector<HTMLElement>(`[name="${result.field}"]`)?.focus();
      }
    } catch {
      setError("The review could not be sent. Check your connection and try again.");
    }
    setStatus("idle");
  }

  if (status === "done") {
    return (
      <div role="status" className="flex h-full min-h-[22rem] flex-col items-center justify-center rounded-3xl border border-border bg-surface p-8 text-center shadow-[var(--card-shadow)]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-fill text-accent-ink">
          <Check size={26} aria-hidden />
        </span>
        <p className="mt-5 text-2xl font-medium tracking-[-0.02em] text-foreground">Thank you for your review.</p>
        <p className="mt-2 max-w-sm text-pretty text-base leading-relaxed text-muted">
          I read every review myself. It will appear on this page once I have approved it.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="review-form-title"
      className="relative rounded-3xl border border-border bg-surface p-6 shadow-[var(--card-shadow)] sm:p-8"
    >
      <h3 id="review-form-title" className="text-2xl font-medium tracking-[-0.02em] text-foreground">Leave a review</h3>
      <p className="mt-1.5 text-base text-muted">Worked with me? Tell others how it went.</p>

      <div className="pointer-events-none absolute -left-[10000px] top-0 h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <fieldset className="mt-6 min-w-0" onMouseLeave={() => setHover(0)}>
        <legend className="text-sm font-medium text-muted">Your rating</legend>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((value) => (
              <label key={value} className="relative flex h-11 w-11 cursor-pointer items-center justify-center" onMouseEnter={() => setHover(value)}>
                <input
                  type="radio"
                  name="rating"
                  value={value}
                  checked={rating === value}
                  onChange={() => { setRating(value); if (badField === "rating") { setBadField(null); setError(""); } }}
                  aria-label={`${value} ${value === 1 ? "star" : "stars"}, ${RATING_WORDS[value]}`}
                  className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
                <Star
                  size={30}
                  aria-hidden
                  strokeWidth={value <= shown ? 0 : 1.5}
                  fill={value <= shown ? "#f5b301" : "none"}
                  className={`pointer-events-none transition-transform duration-150 peer-active:scale-90 ${value <= shown ? "text-[#f5b301]" : "text-foreground/35"}`}
                />
                <span aria-hidden className="pointer-events-none absolute inset-0.5 rounded-xl ring-foreground opacity-0 peer-focus-visible:opacity-100 peer-focus-visible:ring-2" />
              </label>
            ))}
          </div>
          <span aria-live="polite" className="min-h-6 text-sm font-medium text-foreground">{rating ? RATING_WORDS[rating] : ""}</span>
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="review-name" className="text-sm font-medium text-muted">Your name</label>
        <input id="review-name" name="name" type="text" autoComplete="name" required minLength={REVIEW_LIMITS.nameMin} maxLength={REVIEW_LIMITS.nameMax} aria-invalid={badField === "name"} className={controlClass(badField === "name")} />
      </div>

      <div className="mt-5">
        <label htmlFor="review-role" className="text-sm font-medium text-muted">
          Company or role <span className="font-normal">(optional)</span>
        </label>
        <input id="review-role" name="role" type="text" autoComplete="organization-title" maxLength={REVIEW_LIMITS.roleMax} aria-invalid={badField === "role"} className={controlClass(badField === "role")} />
      </div>

      <div className="mt-5">
        <label htmlFor="review-body" className="text-sm font-medium text-muted">Your review</label>
        <textarea
          id="review-body"
          name="body"
          rows={5}
          required
          minLength={REVIEW_LIMITS.bodyMin}
          maxLength={REVIEW_LIMITS.bodyMax}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          aria-invalid={badField === "body"}
          aria-describedby="review-count"
          className={`${controlClass(badField === "body")} resize-y`}
        />
        <p id="review-count" className="mt-1.5 text-right text-sm text-muted">
          {body.length} of {REVIEW_LIMITS.bodyMax}
        </p>
      </div>

      <p role="alert" className={error ? "mt-3 rounded-xl border border-foreground/30 bg-foreground/5 px-4 py-3 text-base text-foreground" : "sr-only"}>
        {error}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent-fill px-6 text-base font-semibold text-accent-ink transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.98] disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? <Loader2 size={18} className="animate-spin" aria-hidden /> : null}
        {status === "sending" ? "Sending" : "Send review"}
      </button>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Reviews are plain text with no links. I approve each one before it shows here.
      </p>
    </form>
  );
}
