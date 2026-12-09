const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Anjali+Auditorium%2C+Omaloor";

export default function Home() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-ivory px-4 py-8">
      <div className="w-full max-w-md border border-gold/70 p-2">
        <div className="border border-gold/40 px-6 py-12 text-center">
          <p className="text-lg italic">request the pleasure of your gracious presence at the</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight">Wedding Reception</h1>

          <div className="mx-auto my-6 h-px w-24 bg-gold" />

          <p className="text-lg">of</p>
          <p className="font-script text-6xl leading-none">Sangeeth Promod</p>
          <p className="my-2 text-lg">with</p>
          <p className="font-script text-6xl leading-none">Silpa</p>

          <div className="mx-auto my-6 h-px w-24 bg-gold" />

          <h2 className="text-2xl font-bold">Anjali Auditorium, Omaloor</h2>
          <p className="mt-1 text-lg">
            February 2, 2027, 11:30&nbsp;AM to 2:00&nbsp;PM
          </p>

          <p className="mt-6 italic">
            The marriage will be solemnized at Guruvayoor Temple on January 31, 2027.
          </p>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-forest px-8 py-3 text-lg text-ivory"
          >
            Open in Maps
          </a>
        </div>
      </div>
    </main>
  );
}
