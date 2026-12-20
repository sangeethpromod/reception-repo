"use client";

import { useEffect, useState } from "react";
import { Monogram } from "./Monogram";

const entries = [
  ["invitation", "Invitation"],
  ["day", "The reception"],
  ["venue", "Venue"],
  ["reply", "Reply"],
] as const;

/** Table of contents that stays in reach and marks the article being read. */
export function Index() {
  const [active, setActive] = useState<string>("invitation");

  useEffect(() => {
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string = entries[0][0];
      for (const [id] of entries) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      }
      setActive(atEnd ? "reply" : current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="Contents" className="paper sticky top-0 z-10 border-b border-rule">
      <div className="flex items-center justify-between gap-4">
        <a href="#invitation" aria-label="Back to the top" className="py-2">
          <Monogram className="text-2xl" />
        </a>
        <ul className="flex gap-5 text-base sm:gap-10">
          {entries.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="block border-b border-transparent py-3 text-muted transition-colors hover:text-ink aria-[current]:border-ink aria-[current]:text-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
