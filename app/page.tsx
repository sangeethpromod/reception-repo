import Countdown from "./Countdown";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Anjali+Auditorium+Omaloor";
const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sangeeth+%26+Silpa+Wedding+Reception&dates=20270202T060000Z/20270202T083000Z&location=Anjali+Auditorium,+Omaloor&details=Wedding+reception+of+Sangeeth+Promod+and+Silpa";

function Divider({ icon = "✿" }: { icon?: string }) {
  return (
    <div className="my-6 flex items-center justify-center gap-4 text-gold" aria-hidden="true">
      <span className="h-px w-16 bg-gold/60 sm:w-28" />
      <span className="text-xl">{icon}</span>
      <span className="h-px w-16 bg-gold/60 sm:w-28" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
      <div className="relative overflow-hidden rounded-sm border border-gold/70 bg-cream p-2 shadow-sm">
        <div className="border border-gold/40 px-5 py-14 text-center sm:px-14 sm:py-20">
          {/* Hero */}
          <section className="rise">
            <p className="text-lg italic sm:text-xl">
              With the blessings of the Almighty and our beloved elders
            </p>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Promod K. Balan and Nisha Promod
            </h2>
            <p className="italic">Kantinikkara House, Kumbazha</p>
            <Divider />
            <p className="text-lg italic sm:text-xl">
              request the pleasure of your gracious presence at the
            </p>
            <h1 className="mt-3 text-5xl font-bold leading-tight sm:text-7xl">
              Wedding Reception
            </h1>
            <Divider icon="❀" />
            <p className="text-lg sm:text-xl">of their beloved son</p>
            <p className="font-script mt-2 text-6xl leading-none sm:text-8xl">
              Sangeeth Promod
            </p>
            <p className="my-3 flex items-center justify-center gap-3 text-xl text-sage">
              <span className="h-px w-10 bg-sage/60" />
              <span className="text-forest">with</span>
              <span className="h-px w-10 bg-sage/60" />
            </p>
            <p className="font-script text-6xl leading-none sm:text-8xl">Silpa</p>
            <p className="mt-6 text-lg">Daughter of</p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Sasikumar T. T. and Deepa Sasikumar
            </h2>
            <p className="italic">Thompil House, Omaloor</p>
          </section>

          <Divider icon="✦" />

          {/* Details */}
          <section id="details" className="mt-2">
            <h2 className="text-3xl font-bold sm:text-4xl">Anjali Auditorium, Omaloor</h2>
            <p className="mt-2 text-xl sm:text-2xl">February 2, 2027 · 11:30 AM to 2:00 PM</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full bg-forest px-6 py-3 text-cream transition-colors hover:bg-forest/85 sm:w-auto"
              >
                Get directions
              </a>
              <a
                href={CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border border-gold px-6 py-3 transition-colors hover:bg-cream-deep sm:w-auto"
              >
                Add to calendar
              </a>
            </div>
          </section>

          <div className="mt-10">
            <Countdown />
          </div>

          <Divider />

          {/* Marriage note */}
          <section>
            <p className="text-xl italic sm:text-2xl">
              The marriage will be solemnized at
              <br />
              Guruvayoor Temple on January 31, 2027.
            </p>
            <p className="mt-5 text-lg italic">
              Your presence and blessings will make our celebration complete.
            </p>
          </section>

          <Divider icon="❀" />

          <footer>
            <p className="text-lg italic">With love and warm regards,</p>
            <p className="text-2xl font-bold sm:text-3xl">Sarayu Promod</p>
          </footer>
        </div>
      </div>
    </main>
  );
}
