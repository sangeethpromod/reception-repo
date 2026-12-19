import Image from "next/image";
import VenueActions from "./VenueActions";

const ADDRESS = "Anjali Auditorium, Omaloor, Pathanamthitta, Kerala";
const QUERY = encodeURIComponent(ADDRESS);
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${QUERY}`;
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${QUERY}&z=14&output=embed`;

const couple = "font-script whitespace-nowrap leading-[1.15] text-[clamp(48px,11vw,64px)] md:text-[clamp(48px,7vw,100px)]";
const parents = "text-xl font-bold leading-snug sm:text-2xl";
const label = "text-base uppercase tracking-[0.25em] text-gold";

export default function Home() {
  return (
    <>
      <header className="px-6 py-3">
        <nav aria-label="Sections" className="flex justify-center gap-10 text-base">
          <a href="#invitation" className="py-2">
            Invitation
          </a>
          <a href="#venue" className="py-2">
            Venue
          </a>
        </nav>
      </header>

      <main>
        {/* One composition: who invites, whose reception, when and where. */}
        <section id="invitation" className="relative overflow-hidden px-6 pb-16 pt-2 text-center">
          <Image
            src="/art/leaves-top.webp"
            alt=""
            width={788}
            height={900}
            loading="eager"
            className="leaves leaves-top top-0 right-0 h-auto w-28 sm:w-52 lg:w-72"
          />
          <Image
            src="/art/leaves-bottom.webp"
            alt=""
            width={520}
            height={1182}
            className="leaves leaves-bottom bottom-0 left-0 h-auto w-16 sm:w-32 lg:w-44"
          />

          <div className="relative mx-auto max-w-[1120px]">
            <Image
              src="/art/portrait.webp"
              alt="Portrait from the invitation card"
              width={480}
              height={450}
              loading="eager"
              className="mx-auto h-auto w-24 mix-blend-multiply sm:w-28"
            />

            <p className="mx-auto mt-3 max-w-xs text-balance text-muted sm:max-w-none">
              With the blessings of the Almighty and our beloved elders,
            </p>
            <p className={`${parents} mt-2`}>
              <span className="inline-block">Promod K. Balan</span> <span className="inline-block">&amp; Nisha Promod</span>
            </p>
            <p className="text-muted">Kainikkara House, Kumbazha</p>
            <p className="mx-auto mt-4 max-w-xl text-balance">
              Request the pleasure of your gracious presence at the <strong>wedding reception</strong> of their
              beloved son
            </p>

            <h1 className="mt-2 flex flex-col items-center font-normal md:flex-row md:items-baseline md:justify-center md:gap-8">
              <span className={couple}>Sangeeth Promod</span>
              <span className="text-lg text-muted">with</span>
              <span className={couple}>Silpa</span>
            </h1>

            <p className="mt-1 text-muted">Daughter of</p>
            <p className={parents}>
              <span className="inline-block">Sasikumar T. T.</span>{" "}
              <span className="inline-block">&amp; Deepa Sasikumar</span>
            </p>
            <p className="text-muted">Thompil House, Omaloor</p>

            <div className="mx-auto mt-6 grid max-w-2xl border-t border-gold/60 pt-5 sm:grid-cols-2 sm:divide-x sm:divide-gold/60">
              <p className="sm:px-6">
                <time dateTime="2027-02-02T11:30:00+05:30">
                  <span className="block text-2xl font-bold">Tuesday, 02.02.2027</span>
                  11:30&nbsp;AM &ndash; 2:00&nbsp;PM
                </time>
              </p>
              <p className="mt-4 sm:mt-0 sm:px-6">
                <span className="block text-2xl font-bold">Anjali Auditorium</span>
                Omaloor, Pathanamthitta
              </p>
            </div>
            <a href="#venue" className="link mt-3">
              Discover the venue
            </a>
          </div>
        </section>

        <section id="venue" className="bg-forest px-6 py-16 text-center text-ivory sm:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
              <span className="inline-block">Tuesday,</span> <span className="inline-block">2 February 2027</span>
            </h2>
            <p className="mt-2 text-xl">Join us in celebration.</p>

            <dl className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <dt className={label}>Time</dt>
                <dd className="mt-2">
                  <span className="block text-2xl">11:30 AM</span>
                  Until 2:00 PM
                </dd>
              </div>
              <div>
                <dt className={label}>Venue</dt>
                <dd className="mt-2">
                  <span className="block text-2xl">Anjali Auditorium</span>
                  Omaloor, Pathanamthitta
                </dd>
              </div>
            </dl>

            <VenueActions address={ADDRESS} directionsUrl={DIRECTIONS_URL} mapUrl={MAP_EMBED_URL} />
          </div>
        </section>
      </main>

      <footer className="px-6 py-16 text-center sm:py-20">
        <p className="mx-auto max-w-lg text-balance text-xl">
          The marriage will be solemnized at Guruvayoor Temple on January&nbsp;31,&nbsp;2027.
        </p>
        <p className="mx-auto mt-4 max-w-lg text-balance text-xl">
          Your presence and blessings will make our celebration complete.
        </p>
        <p className="mt-10 text-muted">With love and warm regards,</p>
        <p className="font-script text-5xl leading-snug">Sarayu Promod</p>
        <p className="mt-2 text-muted">Kainikkara House, Kumbazha</p>
      </footer>
    </>
  );
}
