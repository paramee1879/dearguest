"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; mins: number; secs: number };

function partsUntil(target: number): Parts {
  let d = Math.max(0, target - Date.now());
  const days = Math.floor(d / 864e5);
  d -= days * 864e5;
  const hours = Math.floor(d / 36e5);
  d -= hours * 36e5;
  const mins = Math.floor(d / 6e4);
  d -= mins * 6e4;
  return { days, hours, mins, secs: Math.floor(d / 1e3) };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Live countdown to an ISO date-time, e.g. "2027-02-14T09:42:00+05:30". */
export function Countdown({ to, className = "" }: { to: string; className?: string }) {
  const target = new Date(to).getTime();
  // Starts empty so server and browser render the same HTML, then ticks every second.
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const tick = () => setParts(partsUntil(target));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [target]);

  const cells = [
    { v: parts ? String(parts.days) : "–", l: "days" },
    { v: parts ? pad(parts.hours) : "–", l: "hours" },
    { v: parts ? pad(parts.mins) : "–", l: "mins" },
    { v: parts ? pad(parts.secs) : "–", l: "secs" },
  ];

  return (
    <div className={`flex gap-1.5 ${className}`} role="timer" aria-label="Time until the event">
      {cells.map((c) => (
        <div key={c.l} className="w-[54px] rounded-lg border border-line-strong py-1.5 text-center">
          <div className="font-display text-[22px] leading-tight tabular-nums">{c.v}</div>
          <div className="text-[11px] text-muted">{c.l}</div>
        </div>
      ))}
    </div>
  );
}
