"use client";

import { useState } from "react";

type Props = { address: string; directionsUrl: string; mapUrl: string };

export default function VenueActions({ address, directionsUrl, mapUrl }: Props) {
  const [copy, setCopy] = useState("Copy address");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setCopy("Address copied");
    } catch {
      setCopy("Could not copy");
    }
    setTimeout(() => setCopy("Copy address"), 2500);
  }

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-ivory px-6 py-3 text-forest hover:bg-white"
        >
          Get directions
        </a>
        <button type="button" onClick={copyAddress} className="link" aria-live="polite">
          {copy}
        </button>
        <a href="/reception.ics" download className="link">
          Add to calendar
        </a>
      </div>

      <iframe
        title="Map showing Anjali Auditorium, Omaloor"
        src={mapUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="mt-10 block h-80 w-full border-0 bg-ivory/10 grayscale-[0.6] sepia-[0.25]"
      />
    </>
  );
}
