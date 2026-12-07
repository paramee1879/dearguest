"use client";

import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/config/site";

const field =
  "h-11 w-full rounded-md border border-[#e2dbd0] bg-white px-3.5 text-base text-ink placeholder:text-muted";

/**
 * Lead form in the hero. For now it opens WhatsApp with the details filled in.
 * (feature/rsvp also saves each request to the database.)
 */
export function RequestForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const message = [
      "Hi! I'd like a digital invitation.",
      `Name: ${f.get("name")}`,
      `Event: ${f.get("eventType")}`,
      `Date: ${f.get("eventDate") || "not set yet"}`,
      `Guests: ${f.get("guests") || "not sure yet"}`,
      `Language: ${f.get("language")}`,
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener");
    setSent(true);
  }

  return (
    <div className="glass flex flex-[0_1_360px] flex-col gap-3 rounded-[14px] border border-white/90 px-[26px] py-[30px] shadow-[0_18px_40px_rgba(60,45,30,0.12)]">
      <h2 className="text-center font-display text-[30px] font-normal leading-tight">Request</h2>
      <p className="mb-1.5 text-center text-sm font-light text-muted">
        Tell us about your event and we&apos;ll send a preview within 48 hours.
      </p>

      {sent ? (
        <div className="flex flex-col items-center gap-2 px-2 py-6 text-center" role="status">
          <div className="font-display text-[26px]">Thank you</div>
          <p className="text-sm text-muted">
            Your details are ready in WhatsApp. Press send and we&apos;ll reply within one working
            day.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-1 min-h-11 text-sm text-gold-dark underline"
          >
            Send another request
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-2.5">
          <label className="sr-only" htmlFor="rq-name">Full name</label>
          <input id="rq-name" name="name" required placeholder="Full name" className={field} />

          <label className="sr-only" htmlFor="rq-type">Event type</label>
          <select id="rq-type" name="eventType" required defaultValue="" className={field}>
            <option value="" disabled>Event type</option>
            <option>Wedding</option>
            <option>Homecoming</option>
            <option>Engagement</option>
            <option>Birthday</option>
            <option>Party</option>
            <option>Corporate event</option>
          </select>

          <label className="sr-only" htmlFor="rq-date">Event date</label>
          <input id="rq-date" name="eventDate" type="date" className={field} />

          <label className="sr-only" htmlFor="rq-guests">Guest count</label>
          <input id="rq-guests" name="guests" type="number" min={1} placeholder="Guest count (estimated)" className={field} />

          <label className="sr-only" htmlFor="rq-lang">Invitation language</label>
          <select id="rq-lang" name="language" defaultValue="English" className={field}>
            <option>English</option>
            <option>Sinhala</option>
            <option>Tamil</option>
            <option>Two or more languages</option>
          </select>

          <button
            type="submit"
            className="mt-1.5 min-h-12 rounded-md bg-dark font-display text-[19px] text-ivory transition-opacity hover:opacity-90"
          >
            Request my invitation
          </button>
        </form>
      )}
    </div>
  );
}
