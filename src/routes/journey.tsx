import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { BookingBar } from "@/components/site/BookingBar";
import { ContinueJourney } from "@/components/site/ContinueJourney";
import retreatImg from "@/assets/property-retreat.jpg";
import safariImg from "@/assets/experience-safari.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import cafeImg from "@/assets/property-cafe.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, Flip, CustomEase, DrawSVGPlugin, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");
CustomEase.create("tulia-flip", "0.45, 0.05, 0.55, 0.95");

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Smart Journey — Curate Your Tulia Itinerary" },
      {
        name: "description",
        content:
          "Choose an intent — wellness, honeymoon, safari, business, transit, cultural — and let Tulia weave hotels, cafés, lounges, and rituals into one curated thread.",
      },
      { property: "og:title", content: "Tulia Smart Journey — Curate Your Itinerary" },
      { property: "og:image", content: retreatImg },
    ],
  }),
  component: JourneyPage,
});

const intents = [
  { id: "wellness", label: "Wellness", icon: "◯" },
  { id: "honeymoon", label: "Honeymoon", icon: "◇" },
  { id: "safari", label: "Safari", icon: "△" },
  { id: "business", label: "Business", icon: "□" },
  { id: "transit", label: "Airport Transit", icon: "→" },
  { id: "cultural", label: "Cultural", icon: "✦" },
] as const;

const itineraries: Record<
  string,
  { day: string; title: string; copy: string; icon: string }[]
> = {
  wellness: [
    { day: "Day 01", title: "Arrival · Kiota Lounge KIA", copy: "Soft landing, ginger tea, transfer to Tulia Retreat.", icon: "◯" },
    { day: "Day 02", title: "Botanical Bath & Breath", copy: "Sunrise breath; afternoon herbal bathing in volcanic stone.", icon: "◯" },
    { day: "Day 03", title: "Sound Bath under Acacia", copy: "Evening crystal-bowl ceremony on the savannah deck.", icon: "◯" },
  ],
  honeymoon: [
    { day: "Day 01", title: "Champagne arrival", copy: "Private transfer · welcome ritual at Boutique Hotel courtyard.", icon: "◇" },
    { day: "Day 02", title: "Twin spa & private dinner", copy: "Couple's botanical ritual; dinner under the acacia canopy.", icon: "◇" },
    { day: "Day 03", title: "Crater day-trip", copy: "Private vehicle, picnic lunch, return for sunset.", icon: "◇" },
  ],
  safari: [
    { day: "Day 01", title: "Arusha welcome", copy: "Boutique hotel courtyard · planning with master tracker.", icon: "△" },
    { day: "Day 02", title: "Serengeti expedition", copy: "Sunrise drive, mid-day rest, golden-hour return.", icon: "△" },
    { day: "Day 03", title: "Crater & culture", copy: "Ngorongoro descent, Maasai community visit (with consent).", icon: "△" },
  ],
  business: [
    { day: "Day 01", title: "Boutique check-in", copy: "Workspace prepared · coffee service at Tulia Café Town.", icon: "□" },
    { day: "Day 02", title: "Meetings & spa", copy: "Quiet boardroom; evening hammam ritual.", icon: "□" },
    { day: "Day 03", title: "Departure pause", copy: "Kiota Lounge access · onward flight.", icon: "□" },
  ],
  transit: [
    { day: "Hour 0", title: "Kiota Lounge KIA", copy: "Lounge access, single-origin coffee, shower suite.", icon: "→" },
    { day: "Hour 2", title: "Light dinner", copy: "Curated small plates from local producers.", icon: "→" },
    { day: "Hour 3", title: "Onward", copy: "Priority boarding · gentle exit.", icon: "→" },
  ],
  cultural: [
    { day: "Day 01", title: "Arusha town", copy: "Boutique hotel · spice-garden tour, market walk.", icon: "✦" },
    { day: "Day 02", title: "Maasai heritage", copy: "Walk with elders, shared meal, ceremony attendance.", icon: "✦" },
    { day: "Day 03", title: "Coffee farms", copy: "Estate visit, cupping, return for evening rest.", icon: "✦" },
  ],
};

function IntentButton({
  intent,
  active,
  onClick,
}: {
  intent: (typeof intents)[0];
  active: boolean;
  onClick: () => void;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const onEnter = () => {
    if (active) return;
    gsap.to(btnRef.current, { y: -3, duration: 0.35, ease: "power2.out" });
  };
  const onLeave = () => {
    if (active) return;
    gsap.to(btnRef.current, { y: 0, duration: 0.4, ease: "power2.inOut" });
  };

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`relative px-8 py-4 eyebrow border transition-none ${
        active
          ? "border-bronze bg-bronze text-ivory"
          : "border-charcoal/15 text-charcoal/65 hover:border-bronze/60 hover:text-bronze"
      }`}
      style={{ willChange: "transform" }}
    >
      <span className="mr-2 font-serif italic text-sm opacity-60">{intent.icon}</span>
      {intent.label}
    </button>
  );
}

function DayCard({
  day,
  index,
}: {
  day: (typeof itineraries)["wellness"][0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  return (
    <div
      ref={ref}
      className="itinerary-card border border-charcoal/8 p-10 bg-ivory relative overflow-hidden"
    >
      {/* Accent line top */}
      <svg className="absolute top-0 left-0 w-full h-px" viewBox="0 0 100 1" preserveAspectRatio="none">
        <line
          ref={lineRef}
          x1="0"
          y1="0.5"
          x2="100"
          y2="0.5"
          stroke="oklch(0.58 0.06 75)"
          strokeWidth="0.8"
        />
      </svg>

      <p className="eyebrow text-bronze mb-6 flex items-center gap-3">
        <span className="font-serif italic text-base">{day.icon}</span>
        {day.day}
      </p>
      <h3 className="font-serif text-2xl italic mb-4">{day.title}</h3>
      <p className="text-charcoal/60 font-light leading-relaxed">{day.copy}</p>

      {/* Corner decoration */}
      <div className="absolute bottom-6 right-6 font-serif italic text-charcoal/6 text-5xl select-none">
        {String(index + 1).padStart(2, "0")}
      </div>
    </div>
  );
}

function JourneyPage() {
  const [intent, setIntent] = useState<string>("wellness");
  const gridRef = useRef<HTMLDivElement>(null);
  const selectorRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  const days = itineraries[intent] ?? [];

  const switchIntent = (newIntent: string) => {
    if (newIntent === intent) return;

    // Flip-powered exit → swap state → entrance
    const cards = Array.from(gridRef.current?.querySelectorAll(".itinerary-card") ?? []);

    gsap.to(cards, {
      opacity: 0,
      y: 24,
      stagger: 0.05,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        setIntent(newIntent);
      },
    });
  };

  // Entrance animation whenever days change
  useGSAP(() => {
    const cards = Array.from(gridRef.current?.querySelectorAll(".itinerary-card") ?? []);
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: "tulia-in",
      }
    );
  }, { scope: gridRef, dependencies: [intent] });

  // Scroll entrance for header
  useGSAP(() => {
    const els = headRef.current?.querySelectorAll(".journey-reveal");
    if (els) {
      gsap.fromTo(
        Array.from(els),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: "tulia-in",
          scrollTrigger: { trigger: headRef.current, start: "top 78%" },
        }
      );
    }
  }, { scope: headRef });

  // Selector button entrance
  useGSAP(() => {
    const btns = Array.from(selectorRef.current?.querySelectorAll("button") ?? []);
    gsap.fromTo(
      btns,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.07,
        duration: 0.7,
        ease: "tulia-in",
        scrollTrigger: { trigger: selectorRef.current, start: "top 82%" },
      }
    );
  }, { scope: selectorRef });

  return (
    <PageShell>
      <PageHero
        eyebrow="The Smart Journey"
        title="Tell us why you've come."
        intro="Choose an intent. We'll curate hotel, café, lounge, and ritual into one continuous thread."
        image={retreatImg}
      />

      <section className="py-28 px-6 max-w-6xl mx-auto">
        {/* Intent selector */}
        <div
          ref={selectorRef}
          className="flex flex-wrap justify-center gap-3 mb-24"
        >
          {intents.map((i) => (
            <IntentButton
              key={i.id}
              intent={i}
              active={intent === i.id}
              onClick={() => switchIntent(i.id)}
            />
          ))}
        </div>

        {/* Active intent label */}
        <div ref={headRef} className="mb-14">
          <p className="journey-reveal eyebrow text-charcoal/35 mb-3 text-center opacity-0">
            Your curated itinerary
          </p>
          <h2 className="journey-reveal font-serif text-4xl md:text-5xl italic text-center opacity-0">
            {intents.find((i) => i.id === intent)?.label} — a gentle sequence.
          </h2>
        </div>

        {/* Itinerary grid */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-3 gap-6 mb-20"
        >
          {days.map((d, i) => (
            <DayCard key={`${intent}-${d.day}`} day={d} index={i} />
          ))}
        </div>

        {/* Connector line between grid and booking bar */}
        <ConnectorDivider />

        <BookingBar />
      </section>

      <ContinueJourney
        items={[
          {
            eyebrow: "Wellness",
            title: "Spa Programs",
            copy: "Pair this journey with a botanical ritual.",
            href: "/wellness",
            image: spaImg,
          },
          {
            eyebrow: "Safari",
            title: "Private Expeditions",
            copy: "Extend into the Serengeti.",
            href: "/experiences",
            image: safariImg,
          },
          {
            eyebrow: "Lifestyle",
            title: "Café Pauses",
            copy: "Reserve a tasting at Kiota.",
            href: "/cafes",
            image: cafeImg,
          },
        ]}
      />
    </PageShell>
  );
}

function ConnectorDivider() {
  const ref = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { drawSVG: "50% 50%" },
        {
          drawSVG: "0% 100%",
          duration: 1.4,
          ease: "power2.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        }
      );
    }
  }, { scope: ref });

  return (
    <svg
      ref={ref}
      className="w-full h-px my-16"
      viewBox="0 0 1200 1"
      preserveAspectRatio="none"
    >
      <line
        ref={lineRef}
        x1="0"
        y1="0.5"
        x2="1200"
        y2="0.5"
        stroke="oklch(0.36 0.025 120 / 0.12)"
        strokeWidth="1"
      />
    </svg>
  );
}
