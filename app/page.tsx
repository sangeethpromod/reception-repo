import { Article } from "@/components/invite/Article";
import { Index } from "@/components/invite/Index";
import { Monogram } from "@/components/invite/Monogram";
import { Reply } from "@/components/invite/Reply";
import { Venue } from "@/components/invite/Venue";

const names = "text-[clamp(2.75rem,11vw,5.75rem)] uppercase leading-none tracking-[0.16em]";

export default function Home() {
  return (
    <main className="mx-auto max-w-[920px] px-6 sm:px-10">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-rule py-4 text-base">
        <p>Sangeeth &amp; Silpa</p>
        <p className="text-muted">2 February 2027</p>
      </header>
      <Index />

      {/* Article I */}
      <section id="invitation" aria-label="Article I: The Invitation" className="scroll-mt-14 py-10 sm:py-16">
        <p className="max-w-sm text-base">
          With the blessings of the Almighty
          <br />
          and our beloved elders
        </p>
        <p className="medium mt-8 text-2xl leading-snug">
          <span className="inline-block">Promod K. Balan</span> <span className="inline-block">&amp; Nisha Promod</span>
        </p>
        <p className="text-muted">Kainikkara House, Kumbazha</p>
        <p className="mt-4 max-w-md">
          request the pleasure of your gracious presence at the wedding reception of their beloved son
        </p>

        <h1 className="mt-10 font-normal sm:mt-14">
          <span className={`letterpress block w-fit ${names}`}>Sangeeth</span>
          <span className="my-1 block font-script text-6xl leading-none sm:text-7xl">&amp;</span>
          <span className={`letterpress block w-fit ${names}`}>Silpa</span>
        </h1>

        <p className="mt-6 text-muted">Daughter of</p>
        <p className="medium text-2xl leading-snug">
          <span className="inline-block">Sasikumar T. T.</span> <span className="inline-block">&amp; Deepa Sasikumar</span>
        </p>
        <p className="text-muted">Thompil House, Omaloor</p>

        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <a className="link order-2 self-start sm:order-1 sm:self-auto" href="#day">
            The reception details ↓
          </a>
          <div className="order-1 self-end border-l border-ink pl-6 sm:order-2">
            <p>Tuesday</p>
            <p className="text-4xl sm:text-5xl">
              <time dateTime="2027-02-02">02.02.2027</time>
            </p>
            <p className="text-muted">Omaloor, Pathanamthitta</p>
          </div>
        </div>
      </section>

      <Article id="day" numeral="II" title="The Reception">
        <div className="grid grid-cols-[7rem_1fr] gap-x-4 border-t border-rule py-7 sm:grid-cols-[11rem_1fr] sm:gap-x-6">
          <div>
            <p className="medium text-3xl leading-tight sm:text-4xl">11:30</p>
            <p className="whitespace-nowrap text-base text-muted">Until 2:00 PM</p>
          </div>
          <div>
            <h3 className="medium text-2xl leading-tight">The Wedding Reception</h3>
            <p>Anjali Auditorium, Omaloor</p>
            <p className="mt-2 text-muted">Your presence and blessings will make our celebration complete.</p>
          </div>
        </div>
        <p className="mb-6 text-muted">
          The marriage will be solemnised at Guruvayoor Temple on 31 January 2027.
        </p>
        <a className="link" href="/reception.ics" download>
          Add the reception to your calendar
        </a>
      </Article>

      <Article id="venue" numeral="III" title="Where we shall meet">
        <Venue />
      </Article>

      <Article id="reply" numeral="IV" title="The favour of a reply">
        <p className="-mt-6 mb-10 text-muted">Kindly let us know if you will be joining us at the reception.</p>
        <div className="card max-w-xl p-6 sm:p-10">
          <Reply />
        </div>
      </Article>

      <footer className="flex flex-col items-center border-t border-rule py-16 text-center">
        <Monogram className="text-5xl" />
        <p className="mt-6">With love and warm regards,</p>
        <p className="font-script text-5xl leading-tight">Sarayu Promod</p>
        <p className="mt-4 text-base text-muted">Kainikkara House, Kumbazha</p>
      </footer>
    </main>
  );
}
