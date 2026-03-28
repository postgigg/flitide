"use client";

import { useState, useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface CheckInData {
  product_name: string;
  brand_name: string;
  purchased_at: string; // ISO date string
}

type Step = "loading" | "error" | "question" | "comment" | "thankyou";
type Verdict = "yes" | "no" | null;

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function timeAgo(dateStr: string): string {
  const now = new Date();
  const then = new Date(dateStr);
  const diffMs = now.getTime() - then.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 1) return "today";
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 7) return `${diffDays} days ago`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks === 1) return "1 week ago";
  if (diffWeeks < 5) return `${diffWeeks} weeks ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths === 1) return "1 month ago";
  if (diffMonths < 12) return `${diffMonths} months ago`;
  const diffYears = Math.floor(diffDays / 365);
  if (diffYears === 1) return "1 year ago";
  return `${diffYears} years ago`;
}

/* ------------------------------------------------------------------ */
/*  Inline SVG icons (no emoji)                                        */
/* ------------------------------------------------------------------ */

function ThumbsUp({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </svg>
  );
}

function ThumbsDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 14V2" />
      <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
    </svg>
  );
}

function CheckCircle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function CheckInFlow({ token }: { token: string }) {
  const [step, setStep] = useState<Step>("loading");
  const [data, setData] = useState<CheckInData | null>(null);
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  /* Fetch check-in data on mount */
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/check-in/${token}`);
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(
            body.error || `This check-in link is no longer valid.`
          );
        }
        const json = await res.json();
        setData(json);
        setStep("question");
      } catch (err: unknown) {
        setErrorMsg(
          err instanceof Error ? err.message : "Something went wrong."
        );
        setStep("error");
      }
    }
    load();
  }, [token]);

  /* Auto-focus textarea when comment step appears */
  useEffect(() => {
    if (step === "comment" && textareaRef.current) {
      const timer = setTimeout(() => textareaRef.current?.focus(), 350);
      return () => clearTimeout(timer);
    }
  }, [step]);

  /* Handlers */
  function handleVerdict(v: "yes" | "no") {
    setVerdict(v);
    setStep("comment");
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      await fetch(`/api/check-in/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verdict,
          comment: comment.trim() || null,
        }),
      });
      setStep("thankyou");
    } catch {
      // still show thank you — we don't want the consumer to feel bad
      setStep("thankyou");
    } finally {
      setSubmitting(false);
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-4 py-8">
      {/* Main content area, centered */}
      <div className="w-full max-w-[400px] flex flex-col items-center flex-1 justify-center">
        {/* Wordmark */}
        <div className="mb-8">
          <span
            className="headline text-[22px] tracking-tight text-ink italic"
          >
            FliTide
          </span>
        </div>

        {/* Loading */}
        {step === "loading" && (
          <div className="flex flex-col items-center gap-4 animate-pulse">
            <div className="w-48 h-4 bg-sand rounded-[3px]" />
            <div className="w-32 h-3 bg-sand rounded-[3px]" />
          </div>
        )}

        {/* Error */}
        {step === "error" && (
          <div className="card w-full text-center animate-checkin-fadeIn">
            <p className="font-[var(--font-body)] text-ink-secondary text-[15px] leading-relaxed">
              {errorMsg}
            </p>
          </div>
        )}

        {/* Question */}
        {step === "question" && data && (
          <div className="w-full flex flex-col items-center gap-6 animate-checkin-fadeIn">
            {/* Product context */}
            <div className="text-center flex flex-col items-center gap-2">
              <span className="mono-label text-ink-tertiary">
                {data.brand_name}
              </span>
              <h2 className="font-[var(--font-body)] text-ink text-[16px] font-semibold">
                {data.product_name}
              </h2>
              <span className="mono-label text-ink-faint">
                Purchased {timeAgo(data.purchased_at)}
              </span>
            </div>

            {/* The question */}
            <div className="card w-full text-center py-8 px-6">
              <h1 className="headline text-[22px] leading-snug text-ink">
                Would you buy your{" "}
                <span className="text-burn">{data.product_name}</span>{" "}
                again?
              </h1>
            </div>

            {/* Yes / No buttons */}
            <div className="flex gap-3 w-full">
              <button
                onClick={() => handleVerdict("yes")}
                className="btn btn-secondary flex-1 py-4 text-[11px] hover:border-sage hover:text-sage transition-colors"
              >
                <ThumbsUp className="w-[18px] h-[18px]" />
                Yes
              </button>
              <button
                onClick={() => handleVerdict("no")}
                className="btn btn-secondary flex-1 py-4 text-[11px] hover:border-burn hover:text-burn transition-colors"
              >
                <ThumbsDown className="w-[18px] h-[18px]" />
                No
              </button>
            </div>
          </div>
        )}

        {/* Comment */}
        {step === "comment" && data && (
          <div className="w-full flex flex-col items-center gap-5 animate-checkin-slideUp">
            {/* Verdict badge */}
            <div className="flex items-center gap-2">
              {verdict === "yes" ? (
                <span className="badge badge-relief flex items-center gap-1.5">
                  <ThumbsUp className="w-[11px] h-[11px]" />
                  Yes, I would
                </span>
              ) : (
                <span className="badge badge-regret flex items-center gap-1.5">
                  <ThumbsDown className="w-[11px] h-[11px]" />
                  No, I wouldn&apos;t
                </span>
              )}
            </div>

            {/* Follow-up question */}
            <div className="card w-full flex flex-col gap-4 py-6 px-5">
              <h2 className="headline text-[18px] leading-snug text-ink text-center">
                {verdict === "yes"
                  ? "What made it worth it?"
                  : "What went wrong?"}
              </h2>

              <textarea
                ref={textareaRef}
                className="input resize-none"
                rows={4}
                maxLength={280}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  verdict === "yes"
                    ? "The quality surprised me, still using it every day..."
                    : "It broke after two weeks, the sizing was off..."
                }
              />

              <div className="flex items-center justify-between">
                <span className="mono-label text-ink-faint">
                  Optional · {280 - comment.length} chars left
                </span>
              </div>

              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="btn btn-primary w-full py-3 text-[11px]"
              >
                {submitting ? "Submitting..." : "Submit my verdict"}
              </button>

              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="text-center text-ink-faint font-[var(--font-mono)] text-[9px] uppercase tracking-[1.5px] hover:text-ink-tertiary transition-colors cursor-pointer"
              >
                Skip and submit without comment
              </button>
            </div>
          </div>
        )}

        {/* Thank You */}
        {step === "thankyou" && (
          <div className="w-full flex flex-col items-center gap-6 animate-checkin-fadeIn-slow">
            <div
              className={`${verdict === "yes" ? "text-sage" : "text-burn"} animate-checkin-scaleIn`}
            >
              <CheckCircle />
            </div>

            <div className="card w-full text-center py-8 px-6 flex flex-col gap-4">
              <h1 className="headline text-[22px] leading-snug text-ink">
                Thank you.
              </h1>
              <p className="font-[var(--font-body)] text-ink-secondary text-[15px] leading-relaxed">
                {verdict === "yes"
                  ? "That\u2019s great to hear. Your verdict helps the next person buy with confidence."
                  : "We hear you. Your honesty helps someone else avoid the same regret."}
              </p>
            </div>

            {/* Impact stat */}
            <div className="flex flex-col items-center gap-1.5 mt-2">
              <span className="mono-label text-ink-faint">Impact</span>
              <p className="font-[var(--font-body)] text-ink-tertiary text-[14px] text-center">
                2,847 people helped by verdicts like yours
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="w-full max-w-[400px] mt-12 pt-6 border-t border-border">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <span className="mono-label text-ink-faint">
            Powered by{" "}
            <span
              className="headline text-[9px] tracking-normal not-italic"
              style={{ textTransform: "none", letterSpacing: "0" }}
            >
              FliTide
            </span>
          </span>
          <span className="text-ink-faint text-[9px]">·</span>
          <a
            href="#"
            className="mono-label text-ink-faint hover:text-ink-tertiary transition-colors"
          >
            Privacy
          </a>
          <span className="text-ink-faint text-[9px]">·</span>
          <a
            href="#"
            className="mono-label text-ink-faint hover:text-ink-tertiary transition-colors"
          >
            Unsubscribe
          </a>
        </div>
      </footer>
    </div>
  );
}
