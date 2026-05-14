import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { ContinueJourney } from "@/components/site/ContinueJourney";
import spaImg from "@/assets/wellness-spa.jpg";
import retreatImg from "@/assets/property-retreat.jpg";
import safariImg from "@/assets/experience-safari.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, MotionPathPlugin, CustomEase, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");

export const Route = createFileRoute("/wellness")({
  head: () => ({
    meta: [
      { title: "Tulia Wellness — Botanical Rituals & African Spa Therapies" },
      {
        name: "description",
        content:
          "Botanical bathing, breath, sound, and ancestral healing — the Tulia approach to wellness.",
      },
      { property: "og:image", content: spaImg },
    ],
  }),
  component: WellnessPage,
});

const rituals = [
  {
    name: "Botanical Bath",
    time: "60 min",
    copy: "Hand-gathered herbs steeped in volcanic stone-warmed water.",
    number: "01",
    benefit: "Deep relaxation · skin renewal",
  },
  {
    name: "Acacia Sound Bath",
    time: "45 min",
    copy: "Crystal bowls and ancestral chants under the open sky.",
    number: "02",
    benefit: "Nervous system reset",
  },
  {
    name: "Coffee-Bean Body Polish",
    time: "75 min",
    copy: "Single-origin Tanzanian arabica with shea and frankincense.",
    number: "03",
    benefit: "Circulation · glow",
  },
  {
    name: "Breath & Stillness",
    time: "30 min",
    copy: "Guided breath at sunrise on the savannah deck.",
    number: "04",
    benefit: "Clarity · presence",
  },
  {
    name: "Ancestral Clay Wrap",
    time: "90 min",
    copy: "Volcanic clay sourced from the Rift Valley, applied warm, sealed with silence.",
    number: "05",
    benefit: "Detox · grounding",
  },
];

function RitualRow({
  ritual,
  index,
}: {
  ritual: (typeof rituals)[0];
  index: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const benefitRef = useRef<HTMLParagraphElement>(null);
  const [hovered, setHovered] = useState(false);

  const onEnter = () => {
    setHovered(true);
    gsap.to(nameRef.current, { x: 12, color: "var(--color-bronze)", duration: 0.4, ease: "power2.out" });
    if (lineRef.current)
      gsap.fromTo(lineRef.current, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.55, ease: "power2.out" });
    gsap.to(benefitRef.current, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
    gsap.to(rowRef.current, { backgroundColor: "oklch(0.96 0.008 80 / 0.6)", duration: 0.4 });
  };

  const onLeave = () => {
    setHovered(false);
    gsap.to(nameRef.current, { x: 0, color: "var(--color-charcoal)", duration: 0.4 });
    if (lineRef.current)
      gsap.to(lineRef.current, { drawSVG: "0%", duration: 0.3, ease: "power2.in" });
    gsap.to(benefitRef.current, { opacity: 0, y: 4, duration: 0.3 });
    gsap.to(rowRef.current, { backgroundColor: "transparent", duration: 0.4 });
  };

  return (
    <div
      ref={rowRef}
      className="ritual-row group py-10 border-b border-charcoal/8 cursor-pointer px-5 -mx-5 transition-none"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Number */}
        <span className="col-span-1 font-serif italic text-charcoal/20 text-2xl">{ritual.number}</span>

        {/* Name + benefit */}
        <div className="col-span-6">
          <h3 ref={nameRef} className="font-serif text-3xl italic transition-none mb-1">
            {ritual.name}
          </h3>
          <p
            ref={benefitRef}
            className="eyebrow text-bronze text-[10px] opacity-0 translate-y-1"
          >
            {ritual.benefit}
          </p>
        </div>

        {/* Time */}
        <p className="col-span-3 eyebrow text-charcoal/40 pt-2">{ritual.time}</p>

        {/* Arrow CTA */}
        <span
          className={`col-span-2 text-right eyebrow pt-2 transition-all duration-400 ${
            hovered ? "text-bronze translate-x-1" : "text-charcoal/25"
          }`}
        >
          Book →
        </span>

        {/* Copy */}
        <p className="col-span-10 col-start-2 text-charcoal/55 font-light leading-relaxed mt-3">
          {ritual.copy}
        </p>

        {/* DrawSVG underline */}
        <div className="col-span-10 col-start-2 mt-2">
          <svg className="w-full h-px" viewBox="0 0 100 1" preserveAspectRatio="none">
            <line
              ref={lineRef}
              x1="0"
              y1="0.5"
              x2="100"
              y2="0.5"
              stroke="oklch(0.58 0.06 75)"
              strokeWidth="0.5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

/** Decorative SVG mandala with MotionPath orbiting dot */
function WellnessMandala() {
  const ref = useRef<SVGSVGElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0, scale: 0.6, rotation: -30 },
      {
        opacity: 0.25,
        scale: 1,
        rotation: 0,
        duration: 2.0,
        ease: "tulia-in",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      }
    );

    // Slow perpetual rotation
    gsap.to(ref.current, {
      rotation: 360,
      duration: 40,
      ease: "none",
      repeat: -1,
    });

    // MotionPath orbit
    if (dotRef.current) {
      gsap.to(dotRef.current, {
        motionPath: {
          path: "#orbit-path",
          align: "#orbit-path",
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
        },
        duration: 8,
        ease: "none",
        repeat: -1,
      });
    }
  }, { scope: ref });

  return (
    <svg
      ref={ref}
      className="mt-14 w-48 h-48"
      viewBox="0 0 200 200"
      style={{ opacity: 0 }}
    >
      {/* Outer dashed ring */}
      <circle cx="100" cy="100" r="90" fill="none" stroke="oklch(0.58 0.06 75)" strokeWidth="0.4" strokeDasharray="3 5" />
      {/* Middle ring */}
      <circle id="orbit-path" cx="100" cy="100" r="65" fill="none" stroke="oklch(0.36 0.025 120)" strokeWidth="0.3" />
      {/* Inner rings */}
      <circle cx="100" cy="100" r="40" fill="none" stroke="oklch(0.58 0.06 75)" strokeWidth="0.3" strokeDasharray="1 4" />
      <circle cx="100" cy="100" r="18" fill="none" stroke="oklch(0.36 0.025 120)" strokeWidth="0.25" />
      {/* Center dot */}
      <circle cx="100" cy="100" r="2" fill="oklch(0.58 0.06 75)" />
      {/* 4 compass points */}
      {[0, 90, 180, 270].map((deg) => (
        <line
          key={deg}
          x1="100"
          y1="15"
          x2="100"
          y2="35"
          stroke="oklch(0.58 0.06 75)"
          strokeWidth="0.4"
          transform={`rotate(${deg} 100 100)`}
        />
      ))}
      {/* Orbiting dot */}
      <circle ref={dotRef} cx="100" cy="35" r="3" fill="oklch(0.58 0.06 75)" />
    </svg>
  );
}

function WellnessPage() {
  const introPanelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ritualsRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    // Eyebrow scramble
    if (eyebrowRef.current) {
      ScrollTrigger.create({
        trigger: introPanelRef.current,
        start: "top 78%",
        onEnter: () => {
          gsap.to(eyebrowRef.current!, {
            scrambleText: {
              text: "The Tulia Method",
              chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              speed: 0.8,
            },
            duration: 1.0,
          });
        },
        once: true,
      });
    }

    // Title SplitText
    if (titleRef.current) {
      const split = SplitText.create(titleRef.current, {
        type: "lines",
        linesClass: "overflow-hidden block",
      });
      gsap.fromTo(
        split.lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1.1,
          ease: "tulia-in",
          scrollTrigger: { trigger: introPanelRef.current, start: "top 75%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: introPanelRef });

  useGSAP(() => {
    // Ritual rows staggered entrance
    if (ritualsRef.current) {
      const rows = Array.from(ritualsRef.current.querySelectorAll(".ritual-row"));
      gsap.fromTo(
        rows,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.09,
          duration: 0.9,
          ease: "tulia-in",
          scrollTrigger: { trigger: ritualsRef.current, start: "top 75%" },
        }
      );
    }
  }, { scope: ritualsRef });

  return (
    <PageShell>
      <PageHero
        eyebrow="Wellness"
        title="Stillness, as a practice."
        intro="Botanical, ancestral, and gently modern — rituals shaped by Tanzanian land and tradition."
        image={spaImg}
      />

      {/* Intro + Rituals two-column */}
      <section className="py-36 px-6 max-w-7xl mx-auto grid md:grid-cols-12 gap-20">
        {/* Left: philosophy column */}
        <div ref={introPanelRef} className="md:col-span-4">
          <p ref={eyebrowRef} className="eyebrow text-bronze mb-7 opacity-0">
            The Tulia Method
          </p>
          <h2
            ref={titleRef}
            className="font-serif text-4xl md:text-5xl italic leading-[1.1] mb-9"
          >
            Slow rhythms,<br />deep returns.
          </h2>
          <p className="text-charcoal/60 font-light leading-relaxed text-base mb-6">
            Each ritual is built on three principles: locally-sourced botanicals, the
            unhurried pace of the African day, and the deep listening of our therapists.
          </p>
          <p className="text-charcoal/45 font-light leading-relaxed text-sm">
            All treatments use wild-harvested Tanzanian ingredients: baobab oil,
            volcanic clay, acacia honey, arabica, and hand-dried herbs from the retreat
            gardens.
          </p>

          {/* Decorative mandala */}
          <WellnessMandala />
        </div>

        {/* Right: rituals list */}
        <div ref={ritualsRef} className="md:col-span-8 border-t border-charcoal/8">
          {rituals.map((r, i) => (
            <RitualRow key={r.name} ritual={r} index={i} />
          ))}
        </div>
      </section>

      {/* Full-width spa quote */}
      <SpaPhilosophyBanner />

      <ContinueJourney
        items={[
          {
            eyebrow: "Stay",
            title: "Three-Day Retreat",
            copy: "A full immersion at Tulia Retreat.",
            href: "/hotels/retreat",
            image: retreatImg,
          },
          {
            eyebrow: "Experience",
            title: "Sunrise Safari",
            copy: "Pair stillness with quiet movement.",
            href: "/experiences",
            image: safariImg,
          },
        ]}
      />
    </PageShell>
  );
}

function SpaPhilosophyBanner() {
  const ref = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLBlockquoteElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Parallax
    gsap.to(bgRef.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // Quote SplitText
    if (quoteRef.current) {
      const split = SplitText.create(quoteRef.current, {
        type: "lines",
        linesClass: "overflow-hidden block",
      });
      gsap.fromTo(
        split.lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1.2,
          ease: "tulia-in",
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="relative py-48 px-6 overflow-hidden text-ivory text-center"
    >
      <div ref={bgRef} className="absolute inset-0 scale-110">
        <img src={spaImg} alt="Tulia Spa" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/75" />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <p className="eyebrow text-bronze mb-10">Philosophy</p>
        <blockquote
          ref={quoteRef}
          className="font-serif text-3xl md:text-5xl italic leading-[1.2] text-ivory"
        >
          "The body knows what the mind<br />has yet to surrender."
        </blockquote>
        <p className="eyebrow text-ivory/30 mt-10">— Tulia Wellness Charter</p>
      </div>
    </section>
  );
}
