"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Art, { type Available } from "./Art";
import Countdown from "./Countdown";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Anjali+Auditorium%2C+Omaloor";

const PETALS = [8, 22, 36, 50, 64, 78, 91];

// Flame positions on deepasthambham.webp as fractions of the image: [x, y, row from top].
const LAMP_ROWS: [number, number[]][] = [
  [0.19, [0.429, 0.497, 0.571]],
  [0.27, [0.42, 0.497, 0.576]],
  [0.348, [0.416, 0.497, 0.581]],
  [0.429, [0.406, 0.497, 0.594]],
  [0.505, [0.399, 0.497, 0.603]],
  [0.59, [0.396, 0.497, 0.607]],
  [0.676, [0.393, 0.497, 0.609]],
];
const LAMP_FLAMES = LAMP_ROWS.flatMap(([y, xs], row) =>
  xs.map((x) => [x, y, row] as [number, number, number]),
);

export default function Invitation({ available }: { available: Available }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    // Full motion: parallax + pinned scenes. Only transform and opacity are animated.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const pin = (trigger: string, distance: string) => ({
        trigger,
        start: "top top",
        end: `+=${distance}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      // Scene 1: sky, descend through the clouds to the palm tops.
      gsap
        .timeline({ scrollTrigger: pin('[data-scene="1"]', "60%") })
        .fromTo('[data-s1="sky"]', { yPercent: 0 }, { yPercent: -6, ease: "none", duration: 1 }, 0)
        .fromTo('[data-s1="clouds-back"]', { y: 0 }, { y: () => -window.innerHeight * 0.3, ease: "none", duration: 1 }, 0)
        .fromTo('[data-s1="birds"]', { y: 0 }, { y: () => -window.innerHeight * 0.45, ease: "none", duration: 1 }, 0)
        .fromTo('[data-s1="clouds-front"]', { y: 0 }, { y: () => -window.innerHeight * 0.85, ease: "none", duration: 1 }, 0)
        .fromTo('[data-s1="title"]', { opacity: 1, yPercent: 0 }, { opacity: 0, yPercent: -25, ease: "none", duration: 0.5 }, 0.1)
        .fromTo('[data-s1="hint"]', { opacity: 1 }, { opacity: 0, ease: "none", duration: 0.15 }, 0)
        .fromTo('[data-s1="palms"]', { yPercent: 100 }, { yPercent: 0, ease: "none", duration: 0.6 }, 0.4);

      // Ambient drift (separate inner elements so it never fights the scroll tweens).
      gsap.to('[data-drift="back"]', { xPercent: 4, duration: 14, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to('[data-drift="front"]', { xPercent: -5, duration: 10, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to('[data-drift="birds"]', { xPercent: 12, yPercent: -6, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 });

      // Scene 2: Guruvayoor, temple + lamp rise, lamps light, couple appears, jasmine falls.
      gsap
        .timeline({ scrollTrigger: pin('[data-scene="2"]', "80%") })
        .fromTo('[data-s2="temple"]', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", duration: 0.4 }, 0)
        .fromTo('[data-s2="lamp"]', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", duration: 0.4 }, 0.1)
        .fromTo('[data-s2="glow"]', { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.15, stagger: (_i, el) => (6 - Number((el as HTMLElement).dataset.row)) * 0.03 }, 0.5)
        .fromTo('[data-s2="couple"]', { y: 40, opacity: 0 }, { y: 0, opacity: 1, ease: "none", duration: 0.25 }, 0.6)
        .fromTo(
          '[data-s2="petal"]',
          { y: -60, rotation: 0, opacity: 0 },
          {
            y: () => window.innerHeight,
            rotation: 160,
            opacity: 1,
            ease: "none",
            duration: 0.45,
            stagger: 0.05,
          },
          0.6,
        );
      gsap.fromTo(
        '[data-s2="text"]',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: '[data-scene="2"]', start: "top 70%", once: true },
        },
      );
      gsap.to('[data-flicker]', { scale: 1.12, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.2 });

      // Scene 3: sideways pan over paddy and river; the vallam glides along.
      gsap.set('[data-s3="track"]', { width: "300vw" });
      gsap
        .timeline({ scrollTrigger: pin('[data-scene="3"]', "60%") })
        .fromTo('[data-s3="track"]', { xPercent: 0 }, { xPercent: -66.667, ease: "none", duration: 1 }, 0)
        .fromTo('[data-s3="paddy"]', { xPercent: 0 }, { xPercent: 6, ease: "none", duration: 1 }, 0)
        .fromTo('[data-s3="vallam"]', { x: 0 }, { x: () => window.innerWidth * 1.9, ease: "none", duration: 1 }, 0);

      // Scene 4: lamps frame the invitation, lines settle in. The portrait is deliberately not animated.
      gsap.fromTo(
        '[data-s4="lamp"]',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: { trigger: '[data-scene="4"]', start: "top 60%", once: true },
        },
      );
      gsap.to('[data-flame]', { opacity: 0.65, duration: 0.8, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.3 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 97%", once: true },
          },
        );
      });
    });

    // Reduced motion: static scenes, simple fades only.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal], [data-s2='text']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            scrollTrigger: { trigger: el, start: "top 97%", once: true },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      {/* Scene 1: Sky */}
      <section
        data-scene="1"
        className="relative h-svh overflow-hidden bg-linear-to-b from-[#f7dcc6] to-ivory"
      >
        <div data-s1="sky" className="absolute inset-x-0 top-0 h-[112%]">
          <Art name="sky" available={available} eager cover />
        </div>

        {/* Cloud bands are 3:1, wider than the screen so drifting never shows an edge. */}
        <div data-s1="clouds-back" className="absolute inset-x-0 top-[38%] opacity-60">
          <div data-drift="back" className="-ml-[40%] aspect-[3/1] w-[180%]">
            <Art name="clouds-back" available={available} eager />
          </div>
        </div>

        <div data-s1="birds" className="absolute left-[6%] top-[7%] aspect-[5/2] w-[62%]">
          <div data-drift="birds" className="h-full w-full">
            <Art name="birds" available={available} eager />
          </div>
        </div>

        <div data-s1="clouds-front" className="absolute inset-x-0 top-[58%]">
          <div data-drift="front" className="-ml-[40%] aspect-[3/1] w-[180%]">
            <Art name="clouds-front" available={available} eager />
          </div>
        </div>

        <div data-s1="title" className="absolute inset-x-0 top-[20%] z-10 px-6 text-center">
          <h1 className="font-script text-[3.75rem] leading-[0.95] text-ivory [text-shadow:0_2px_14px_rgb(15_74_36/0.45)] sm:text-8xl">
            Sangeeth
            <span className="mx-2">&amp;</span>
            <span className="block">Silpa</span>
          </h1>
        </div>

        <div data-s1="palms" className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
          <div className="-ml-[12%] aspect-[3/2] w-[125%]">
            <Art name="palms" available={available} eager />
          </div>
        </div>

        <div
          data-s1="hint"
          className="absolute inset-x-0 bottom-6 z-20 flex flex-col items-center text-xs uppercase tracking-[0.3em] text-forest"
        >
          <span>Scroll</span>
          <svg className="hint mt-2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </section>

      {/* Scene 2: Guruvayoor */}
      <section
        data-scene="2"
        className="relative h-svh overflow-hidden bg-linear-to-b from-ivory via-ivory to-sage/50"
      >
        <div data-s2="text" className="absolute inset-x-0 top-[9%] z-20 px-8 text-center">
          <p className="mx-auto max-w-sm text-balance text-2xl italic leading-snug sm:text-3xl">
            The marriage will be solemnized at Guruvayoor Temple on January 31, 2027.
          </p>
        </div>

        <div data-s2="temple" className="absolute bottom-[16%] left-1/2 aspect-[2/1] w-[96%] -translate-x-1/2">
          <Art name="temple" available={available} shadow />
        </div>

        {/* Box matches the 2:3 art so glow percentages land on the real flames. */}
        <div data-s2="lamp" className="absolute bottom-[16%] right-[2%] aspect-[2/3] h-[40%]">
          <Art name="deepasthambham" available={available} shadow />
          {LAMP_FLAMES.map(([x, y, row], i) => (
            <div
              key={i}
              data-s2="glow"
              data-row={row}
              className="pointer-events-none absolute aspect-square w-[12%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
            >
              <div
                data-flicker
                className="h-full w-full rounded-full bg-[radial-gradient(circle,rgb(255_190_60/0.7),transparent_70%)]"
              />
            </div>
          ))}
        </div>

        <div data-s2="couple" className="absolute bottom-0 left-1/2 h-[34%] w-[56%] -translate-x-1/2">
          <Art name="couple" available={available} shadow />
        </div>

        {PETALS.map((left) => (
          <div
            key={left}
            data-s2="petal"
            className="pointer-events-none absolute top-0 z-10 hidden h-7 w-7 motion-safe:block"
            style={{ left: `${left}%` }}
          >
            <Art name="jasmine" available={available} />
          </div>
        ))}
      </section>

      {/* Scene 3: Journey to Omaloor */}
      <section
        data-scene="3"
        className="relative h-svh overflow-hidden bg-linear-to-b from-sage/50 via-ivory to-sage/60"
      >
        <div data-s3="track" className="absolute inset-y-0 left-0 w-full">
          <div data-s3="paddy" className="absolute bottom-[22%] left-0 h-[38%] w-full">
            <Art name="paddy" available={available} cover />
          </div>
          <div className="absolute bottom-0 left-0 h-[24%] w-full">
            <Art name="river" available={available} cover />
          </div>
          <div data-s3="vallam" className="absolute bottom-[6%] left-[10%] h-[22%] w-[46vw] max-w-130">
            <Art name="vallam" available={available} shadow />
          </div>
        </div>
      </section>

      {/* Scene 4: Reception */}
      <section data-scene="4" className="relative overflow-hidden bg-ivory px-16 pb-12 pt-8 sm:px-32">
        {[
          { side: "left-1", id: "l" },
          { side: "right-1", id: "r" },
        ].map(({ side, id }) => (
          <div key={id} data-s4="lamp" className={`absolute top-24 h-44 w-14 sm:w-20 ${side}`}>
            <div
              data-flame
              className="pointer-events-none absolute -top-3 left-1/2 h-12 w-12 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(200_135_15/0.7),transparent_70%)]"
            />
            <Art name="nilavilakku" available={available} shadow />
          </div>
        ))}

        <div className="mx-auto max-w-md text-center">
          {/* Portrait: still, no animation or effects. */}
          <div className="mx-auto h-36 w-32">
            <Art name="portrait" available={available} alt="Portrait" />
          </div>

          <div className="mt-5 space-y-2">
            <p data-reveal className="text-lg italic">
              With the blessings of the Almighty and our beloved elders,
            </p>
            <h2 data-reveal className="text-2xl font-bold leading-tight">
              Promod K. Balan and Nisha Promod
            </h2>
            <p data-reveal className="italic">Kantinikkara House, Kumbazha,</p>
            <p data-reveal className="pt-2 text-lg italic">
              request the pleasure of your gracious presence at the
            </p>
            <h2 data-reveal className="text-4xl font-bold leading-tight">Wedding Reception</h2>
            <p data-reveal className="pt-2 text-lg">of their beloved son</p>
            <p data-reveal className="font-script text-6xl leading-none text-balance">Sangeeth Promod</p>
            <p data-reveal className="text-lg">with</p>
            <p data-reveal className="font-script text-6xl leading-none">Silpa</p>
            <p data-reveal className="pt-2 text-lg">daughter of</p>
            <h2 data-reveal className="text-2xl font-bold leading-tight">
              Sasikumar T. T. and Deepa Sasikumar
            </h2>
            <p data-reveal className="italic">Thompil House, Omaloor.</p>
          </div>

          <div data-reveal className="mx-auto my-5 h-px w-24 bg-gold" />

          <div className="space-y-2">
            <h2 data-reveal className="text-2xl font-bold leading-tight">Anjali Auditorium, Omaloor</h2>
            <p data-reveal className="text-balance text-lg">
              February 2, 2027, 11:30&nbsp;AM to 2:00&nbsp;PM
            </p>
          </div>

          <div className="mt-5 space-y-2">
            <p data-reveal className="italic">
              Your presence and blessings will make our celebration complete.
            </p>
            <p data-reveal className="italic">With love and warm regards,</p>
            <p data-reveal className="text-xl font-bold">Sarayu Promod</p>
          </div>

          <div data-reveal className="mt-6">
            <Countdown />
          </div>

          <a
            data-reveal
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-forest px-8 py-3 text-lg text-ivory"
          >
            Open in Maps
          </a>
        </div>
      </section>
    </div>
  );
}
