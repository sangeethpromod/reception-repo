"use client";

import { useEffect, useState } from "react";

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
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  // Hidden once the reception time has passed.
  if (now !== null && now >= TARGET) return null;

  const items = parts(now === null ? 0 : TARGET - now);

  return (
    <div className="grid grid-cols-4 gap-1" role="timer" aria-label="Time until the reception">
      {items.map((i) => (
        <div key={i.label} className="border border-gold/60 bg-ivory/80 px-1 py-3 text-center">
          <div className="text-2xl font-medium tabular-nums">
            {now === null ? "--" : String(i.value).padStart(2, "0")}
          </div>
          <div className="text-[9px] uppercase tracking-[0.06em] text-gold">{i.label}</div>
        </div>
      ))}
    </div>
  );
}
