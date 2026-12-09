"use client";

import { useEffect, useState } from "react";

// Reception: February 2, 2027, 11:30 AM IST
const TARGET = new Date("2027-02-02T11:30:00+05:30").getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { label: "Days", value: Math.floor(s / 86400) },
    { label: "Hours", value: Math.floor((s % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((s % 3600) / 60) },
    { label: "Seconds", value: s % 60 },
  ];
}

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = parts(now === null ? 0 : TARGET - now);

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-6" aria-label="Countdown to the reception">
      {items.map((i) => (
        <div
          key={i.label}
          className="rounded-xl border border-gold/40 bg-cream px-2 py-4 text-center"
        >
          <div className="text-3xl font-semibold tabular-nums sm:text-5xl">
            {now === null ? "--" : String(i.value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-xs uppercase tracking-[0.2em] text-gold sm:text-sm">
            {i.label}
          </div>
        </div>
      ))}
    </div>
  );
}
