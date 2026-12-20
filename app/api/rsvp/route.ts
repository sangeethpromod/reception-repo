import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const attending = body?.attending;

  if (!name || (attending !== "yes" && attending !== "no")) {
    return NextResponse.json({ error: "Invalid RSVP" }, { status: 400 });
  }

  const guests = attending === "yes" ? Math.min(Math.max(Math.trunc(Number(body.guests)) || 1, 1), 10) : 0;
  const guestNames = (Array.isArray(body.guestNames) ? body.guestNames : [])
    .map((n: unknown) => String(n ?? "").trim().slice(0, 100))
    .filter(Boolean)
    .slice(0, Math.max(guests - 1, 0));

  const rsvp = {
    event: "reception", // the wedding site posts to the same backend
    // Stable per device: when a guest amends a reply, the latest row with this id wins
    id: String(body.id ?? "").slice(0, 64),
    name: name.slice(0, 100),
    attending,
    guests,
    guestNames,
    submittedAt: new Date().toISOString(),
  };

  // Always visible in server logs, so a reply can be recovered if saving fails.
  console.log("RSVP", rsvp);

  // The reply is saved by the Go backend (ledger-api) and shown on the finance app's Card RSVP page.
  const api = process.env.RSVP_API_URL;
  if (!api) {
    console.error("RSVP_API_URL is not set");
    return NextResponse.json({ error: "Could not save" }, { status: 503 });
  }
  const saved = await post(`${api.replace(/\/$/, "")}/public/card-rsvp`, rsvp);
  if (!saved) return NextResponse.json({ error: "Could not save" }, { status: 502 });

  // Optional copy to a sheet or webhook; the reply is already saved, so its failure is not the guest's.
  const webhook = process.env.RSVP_WEBHOOK_URL;
  if (webhook && !(await post(webhook, rsvp))) console.error("RSVP webhook failed", rsvp.id);

  return NextResponse.json({ ok: true });
}

async function post(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null);
  return !!res?.ok;
}
