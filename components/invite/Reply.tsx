"use client";

import { useEffect, useState } from "react";
import { Seal } from "./Seal";

type Rsvp = { id: string; name: string; attending: "yes" | "no"; guests: number; guestNames?: string[] };

const KEY = "reception-rsvp";

// randomUUID is unavailable over plain http (e.g. testing on a phone via LAN)
const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

export function Reply() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<Rsvp["attending"] | "">("");
  const [guests, setGuests] = useState(1);
  const [others, setOthers] = useState<string[]>([]); // names of the people coming with the signer
  const [saved, setSaved] = useState<Rsvp | null>(null);
  const [editing, setEditing] = useState(true);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [fresh, setFresh] = useState(false); // press the seal only on a new submission

  // Restore a reply previously sent from this device
  useEffect(() => {
    try {
      const prev: Rsvp | null = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (!prev?.id) return;
      // Runs once: the server cannot see localStorage, so the reply can only be restored after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSaved(prev);
      setName(prev.name);
      setAttending(prev.attending);
      setGuests(prev.guests || 1);
      setOthers(prev.guestNames ?? []);
      setEditing(false);
    } catch {}
  }, []);

  const companions = Math.min(Math.max(guests, 1), 10) - 1;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!attending || !name.trim()) return;
    const rsvp: Rsvp = {
      id: saved?.id ?? newId(),
      name: name.trim(),
      attending,
      guests: attending === "yes" ? guests || 1 : 0,
      guestNames: attending === "yes" ? Array.from({ length: companions }, (_, i) => (others[i] ?? "").trim()) : [],
    };
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rsvp),
      });
      if (!res.ok) throw new Error();
    } catch {
      setStatus("error");
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(rsvp));
    } catch {}
    setSaved(rsvp);
    setFresh(true);
    setEditing(false);
    setStatus("idle");
  }

  if (saved && !editing) {
    return (
      <div role="status">
          <p className="medium text-2xl leading-snug">
            Thank you, {saved.name.split(/\s+/)[0]}.{" "}
            {saved.attending === "yes" ? "We look forward to celebrating with you." : "You will be missed."}
          </p>
          <p className="mt-4 text-muted">
            {saved.attending === "yes"
              ? `Accepted with joy, for ${saved.guests === 1 ? "one guest" : `${saved.guests} guests`}.`
              : "Declined with regret."}
          </p>
          {!!saved.guestNames?.some(Boolean) && (
            <p className="mt-1 break-words text-muted">With {saved.guestNames.filter(Boolean).join(", ")}.</p>
          )}
          <p className="mt-4 break-words font-script text-6xl leading-tight">{saved.name}</p>
          <p className="border-t border-rule pt-2 text-base text-muted">Your reply has been received.</p>
          <div className="mt-6 flex items-end justify-between gap-4">
            <button type="button" className="link" onClick={() => setEditing(true)}>
              Amend my reply
            </button>
            <Seal press={fresh} />
          </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <fieldset>
        <legend className="mb-4">I, the undersigned,</legend>
        {(
          [
            ["yes", "Joyfully accept your invitation."],
            ["no", "Regretfully decline your invitation."],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className="flex min-h-11 cursor-pointer items-center gap-4">
            <input
              type="radio"
              name="attending"
              value={value}
              required
              checked={attending === value}
              onChange={() => setAttending(value)}
              className="size-4 accent-ink"
            />
            {label}
          </label>
        ))}
      </fieldset>

      {attending === "yes" && (
        <label className="flex flex-wrap items-center gap-4">
          Number attending, including yourself
          <input
            type="number"
            min={1}
            max={10}
            required
            value={guests || ""}
            onChange={(e) => setGuests(e.target.valueAsNumber || 0)}
            className="w-16 border-b border-ink bg-transparent text-center"
          />
        </label>
      )}

      {attending === "yes" && companions > 0 && (
        <fieldset className="space-y-3">
          <legend className="mb-2 text-muted">Who is coming with you?</legend>
          {Array.from({ length: companions }, (_, i) => (
            <input
              key={i}
              required
              maxLength={100}
              aria-label={`Name of guest ${i + 2}`}
              placeholder={`Name of guest ${i + 2}`}
              value={others[i] ?? ""}
              onChange={(e) => {
                const value = e.target.value;
                setOthers((prev) => Array.from({ length: Math.max(prev.length, i + 1) }, (_, j) => (j === i ? value : (prev[j] ?? ""))));
              }}
              className="min-h-11 w-full border-b border-ink bg-transparent placeholder:text-muted/60"
            />
          ))}
        </fieldset>
      )}

      <div>
        <label htmlFor="name" className="block text-muted">
          Signed with warm wishes,
        </label>
        <input
          id="name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-20 w-full border-b border-ink bg-transparent font-script text-5xl placeholder:text-muted/60"
        />
      </div>

      {status === "error" && (
        <p role="alert">Your reply could not be sent. Please try again.</p>
      )}

      <div className="flex flex-col items-end gap-3 border-t border-rule pt-6">
      <p className="text-base text-muted">Kindly confirm your reply.</p>
      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-12 cursor-pointer rounded-[2px] border border-ink px-8 transition-colors hover:bg-ink hover:text-paper disabled:cursor-wait disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Sign & seal"}
      </button>
      </div>
    </form>
  );
}
