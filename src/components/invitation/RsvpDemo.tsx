"use client";

import { useState } from "react";

/** RSVP buttons for the sample invitation on the landing page. Nothing is saved. */
export function RsvpDemo() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const [seats, setSeats] = useState(2);

  const btn = "min-h-11 flex-1 rounded-md border text-[13px] transition-colors";

  return (
    <div className="w-full">
      <div className="mt-4 flex w-full gap-2">
        <button
          type="button"
          aria-pressed={answer === "yes"}
          onClick={() => setAnswer("yes")}
          className={`${btn} ${answer === "yes" ? "border-dark bg-dark text-ivory" : "border-dark bg-white text-dark"}`}
        >
          Joyfully accept
        </button>
        <button
          type="button"
          aria-pressed={answer === "no"}
          onClick={() => setAnswer("no")}
          className={`${btn} ${answer === "no" ? "border-gold-dark bg-gold-dark text-white" : "border-[#cfc4b3] bg-white text-muted"}`}
        >
          Can&apos;t make it
        </button>
      </div>

      <div className="mt-2.5 min-h-[62px] text-center text-xs" aria-live="polite">
        {answer === "yes" && (
          <>
            <div className="flex items-center justify-center gap-2.5 text-[13px]">
              <span>Seats</span>
              <button type="button" aria-label="One seat fewer" onClick={() => setSeats((s) => Math.max(1, s - 1))} className="h-9 w-9 rounded-full border border-[#cfc4b3] bg-white text-lg">−</button>
              <span className="min-w-4 font-medium tabular-nums">{seats}</span>
              <button type="button" aria-label="One seat more" onClick={() => setSeats((s) => Math.min(10, s + 1))} className="h-9 w-9 rounded-full border border-[#cfc4b3] bg-white text-lg">+</button>
            </div>
            <p className="mt-1 text-[#4f7a5c]">
              Thank you. We&apos;ll keep {seats} {seats === 1 ? "seat" : "seats"} for you.
            </p>
          </>
        )}
        {answer === "no" && <p className="text-muted">We&apos;ll miss you. Thank you for letting us know.</p>}
        {answer === null && <p className="text-muted">Kindly reply by 31 January</p>}
      </div>
    </div>
  );
}
