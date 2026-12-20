"use client";

import { useState } from "react";

const ADDRESS = "Anjali Auditorium, Omaloor, Pathanamthitta, Kerala";
const QUERY = encodeURIComponent(ADDRESS);
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${QUERY}`;
const MAP = `https://maps.google.com/maps?q=${QUERY}&z=14&output=embed`;

export function Venue() {
  const [copied, setCopied] = useState<"" | "yes" | "failed">("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <h3 className="medium text-2xl leading-tight">Anjali Auditorium</h3>
        <address className="mt-2 max-w-xs not-italic text-muted">
          Omaloor, Pathanamthitta,
          <br />
          Kerala, India
        </address>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
          <a className="link" href={DIRECTIONS} target="_blank" rel="noreferrer">
            Get directions
          </a>
          <button type="button" className="link" onClick={copy}>
            {copied === "yes" ? "Address copied" : "Copy address"}
          </button>
        </div>
        {copied === "failed" && (
          <p role="alert" className="mt-3 text-base text-muted">
            Couldn’t copy. Please press and hold the address to select it.
          </p>
        )}
      </div>
      <figure className="card self-start p-3">
        <iframe
          title="Map showing Anjali Auditorium, Omaloor"
          src={MAP}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-[4/3] w-full border border-rule grayscale-[0.7] sepia-[0.2]"
        />
        <figcaption className="pt-2 text-base">Anjali Auditorium, Omaloor</figcaption>
      </figure>
    </div>
  );
}
