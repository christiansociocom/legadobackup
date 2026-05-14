import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { ContinueJourney } from "@/components/site/ContinueJourney";
import cafeImg from "@/assets/property-cafe.jpg";
import loungeImg from "@/assets/property-lounge.jpg";
import coffeeImg from "@/assets/feature-coffee.jpg";
import retreatImg from "@/assets/property-retreat.jpg";
import safariImg from "@/assets/experience-safari.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, CustomEase, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");

export const Route = createFileRoute("/cafes/")({
  head: () => ({
    meta: [
      { title: "Tulia Cafés & Kiota Coffee — Slow Lifestyle Across Tanzania" },
      {
        name: "description",
        content:
          "Tulia Café Arusha Town, Tulia Café Arusha Airport, and Kiota Coffee at Kilimanjaro International — the art of the pause.",
      },
      { property: "og:title", content: "Tulia Cafés — The Art of the Pause" },
      { property: "og:image", content: cafeImg },
    ],
  }),
  component: CafesPage,
});

const venues = [
  {
    name: "Tulia Café Arusha Town",
    eyebrow: "Lifestyle · Arusha",
    img: cafeImg,
    copy: "A morning ritual and an afternoon refuge — single-origin coffee, small plates, slow conversation.",
    hours: "07:00 — 20:00",
    signature: "House Blend Flat White",
    number: "01",
  },
  {
    name: "Tulia Café Arusha Airport",
    eyebrow: "Transit · ARK",
    img: loungeImg,
    copy: "Composure before takeoff — a quiet corner away from departure noise.",
    hours: "05:30 — 22:00",
    signature: "Cardamom Cold Press",
    number: "02",
  },
  {
    name: "Kiota Coffee · Kilimanjaro",
    eyebrow: "Lounge · KIA",
    img: coffeeImg,
    copy: "Kilimanjaro International's premier sanctuary — coffee, calm, and considered service.",
    hours: "04:00 — 23:00",
    signature: "Volcanic Stone Pour-Over",
    number: "03",
  },
];

function VenueCard({
  venue,
  index,
}: {
  venue: (typeof venues)[0];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    // Staggered clip-path reveal direction alternates
    const dir = index % 2 === 0 ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";
    gsap.fromTo(
      imgWrapRef.current,
      { clipPath: dir },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.5,
        ease: "tulia-in",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
        },
      }
    );

    // Eyebrow scramble
    if (eyebrowRef.current) {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 82%",
        onEnter: () => {
          gsap.to(eyebrowRef.current!, {
            scrambleText: {
              text: venue.eyebrow,
              chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ·",
              speed: 0.9,
            },
            duration: 1.0,
          });
        },
        once: true,
      });
    }

    // Name SplitText
    if (nameRef.current) {
      const split = SplitText.create(nameRef.current, {
        type: "lines",
        linesClass: "overflow-hidden block",
      });
      gsap.fromTo(
        split.lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.07,
          duration: 0.9,
          ease: "tulia-in",
          delay: 0.2,
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: ref });

  const onEnter = () => {
    gsap.to(imgRef.current, { scale: 1.07, duration: 1.6, ease: "power2.out" });
    if (lineRef.current)
      gsap.fromTo(lineRef.current, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7, ease: "power2.out" });
  };
  const onLeave = () => {
    gsap.to(imgRef.current, { scale: 1, duration: 1.6, ease: "power2.out" });
    if (lineRef.current)
      gsap.to(lineRef.current, { drawSVG: "0%", duration: 0.4, ease: "power2.in" });
  };

  return (
    <article
      ref={ref}
      className="group cursor-pointer"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Image */}
      <div
        ref={imgWrapRef}
        className="overflow-hidden aspect-[4/5] mb-8 relative"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <img
          ref={imgRef}
          src={venue.img}
          alt={venue.name}
          loading="lazy"
          className="w-full h-full object-cover will-change-transform"
        />
        {/* Number overlay */}
        <div className="absolute top-5 left-5 font-serif italic text-ivory/15 text-6xl select-none">
          {venue.number}
        </div>
        {/* Hours badge */}
        <div className="absolute bottom-5 right-5 bg-charcoal/70 backdrop-blur-sm px-4 py-2">
          <p className="eyebrow text-ivory/70 text-[10px]">{venue.hours}</p>
        </div>
      </div>

      {/* Content */}
      <p ref={eyebrowRef} className="eyebrow text-bronze mb-3 opacity-0">
        {venue.eyebrow}
      </p>
      <h3 ref={nameRef} className="font-serif text-2xl md:text-3xl italic mb-5">
        {venue.name}
      </h3>

      {/* DrawSVG line */}
      <svg className="w-12 mb-5" viewBox="0 0 48 1">
        <line
          ref={lineRef}
          x1="0"
          y1="0.5"
          x2="48"
          y2="0.5"
          stroke="oklch(0.58 0.06 75)"
          strokeWidth="0.8"
        />
      </svg>

      <p className="text-charcoal/60 font-light leading-relaxed mb-6">{venue.copy}</p>

      {/* Signature */}
      <p className="eyebrow text-charcoal/35">
        Signature · <span className="text-olive">{venue.signature}</span>
      </p>
    </article>
  );
}

function CoffeeCeremonySection() {
  const ref = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Orb entrance
    gsap.fromTo(
      orbRef.current,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.4,
        ease: "tulia-in",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      }
    );

    // Slowly rotate orb on scroll
    gsap.to(orbRef.current, {
      rotation: 360,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 3,
      },
    });

    if (h2Ref.current) {
      const split = SplitText.create(h2Ref.current, {
        type: "lines",
        linesClass: "overflow-hidden block",
      });
      gsap.fromTo(
        split.lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1.0,
          ease: "tulia-in",
          scrollTrigger: { trigger: ref.current, start: "top 78%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="py-36 px-6 bg-charcoal text-ivory overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div>
          <p className="eyebrow text-bronze mb-8">The Coffee Ceremony</p>
          <h2 ref={h2Ref} className="font-serif text-4xl md:text-5xl italic mb-10">
            A cup is not a cup.<br />It is an invitation.
          </h2>
          <p className="text-ivory/55 font-light leading-relaxed mb-8 max-w-md">
            Tanzanian arabica, stone-roasted over slow heat, served with cardamom and
            unhurried attention. Our baristas are trained in ceremony as much as craft.
          </p>
          <p className="eyebrow text-ivory/30">
            Single origin · Volcanic stone methods · Direct trade
          </p>
        </div>

        {/* Decorative rotating orb */}
        <div className="relative flex items-center justify-center h-80">
          <div
            ref={orbRef}
            className="w-64 h-64 border border-ivory/8"
            style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="font-serif italic text-ivory/20 text-6xl">∞</p>
              <p className="eyebrow text-ivory/25 mt-4 text-xs">endless mornings</p>
            </div>
          </div>
          {/* Orbiting dot */}
          <div className="absolute w-3 h-3 bg-bronze rounded-full"
            style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%) translateY(-120px)" }} />
        </div>
      </div>
    </section>
  );
}

function CafesPage() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = Array.from(gridRef.current?.querySelectorAll("article") ?? []);
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.0,
        ease: "tulia-in",
        scrollTrigger: { trigger: gridRef.current, start: "top 78%" },
      }
    );
  }, { scope: gridRef });

  return (
    <PageShell>
      <PageHero
        eyebrow="Cafés & Lounges"
        title="The art of the pause."
        intro="Three sanctuaries woven into the rhythm of the day — for the morning, the afternoon, and the moment before takeoff."
        image={cafeImg}
      />

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div ref={gridRef} className="grid md:grid-cols-3 gap-12">
          {venues.map((v, i) => (
            <VenueCard key={v.name} venue={v} index={i} />
          ))}
        </div>
      </section>

      <CoffeeCeremonySection />

      <ContinueJourney
        items={[
          {
            eyebrow: "Hotels",
            title: "Stay at Tulia Retreat",
            copy: "Extend the pause into a multi-day sanctuary.",
            href: "/hotels/retreat",
            image: retreatImg,
          },
          {
            eyebrow: "Experience",
            title: "Private Safari",
            copy: "After your coffee, the Serengeti.",
            href: "/experiences",
            image: safariImg,
          },
        ]}
      />
    </PageShell>
  );
}
