import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { ContinueJourney } from "@/components/site/ContinueJourney";
import safariImg from "@/assets/experience-safari.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import retreatImg from "@/assets/property-retreat.jpg";
import cafeImg from "@/assets/property-cafe.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, MotionPathPlugin, CustomEase, Flip, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");

export const Route = createFileRoute("/experiences")({
  head: () => ({
    meta: [
      { title: "Tulia Experiences — Safaris, Culture & Romance in Tanzania" },
      {
        name: "description",
        content:
          "Private safaris, cultural journeys, romantic itineraries and wellness retreats curated by Tulia Group across Tanzania.",
      },
      { property: "og:image", content: safariImg },
    ],
  }),
  component: ExperiencesPage,
});

const experiences = [
  {
    tag: "Safari",
    title: "Private Serengeti Expedition",
    duration: "3 — 7 nights",
    copy: "Custom-routed expeditions through the crater and plains, with master trackers. Dawn starts, midday rest, golden-hour return.",
    number: "01",
    detail: "Includes private vehicle, expert tracker, camp meals",
  },
  {
    tag: "Romance",
    title: "Honeymoon in Stillness",
    duration: "5 nights",
    copy: "Private dinners under acacia, twin spa rituals, and sunrise champagne above the Rift Valley.",
    number: "02",
    detail: "Couple's ritual · private dining · curated surprises",
  },
  {
    tag: "Culture",
    title: "Maasai Living Heritage",
    duration: "1 — 2 days",
    copy: "Walk with elders, share a meal, and witness ceremony with deep respect. This is not performance — it is presence.",
    number: "03",
    detail: "Community-led · respectful protocols · small groups",
  },
  {
    tag: "Wellness",
    title: "Three-Day Retreat",
    duration: "3 nights",
    copy: "Breath, botanical bathing, sound, and stillness — paced gently across three days of unscheduled space.",
    number: "04",
    detail: "Full spa access · botanical bath · sound ceremony",
  },
  {
    tag: "Adventure",
    title: "Kilimanjaro Approach Trek",
    duration: "2 — 4 days",
    copy: "Not the summit — the journey toward it. Walking through cloud forest at altitude, returning to warmth each evening.",
    number: "05",
    detail: "Day-hike · acclimatisation route · expert guide",
  },
];

function ExperienceRow({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
  const detailRef = useRef<HTMLParagraphElement>(null);
  const [hovered, setHovered] = useState(false);

  const onEnter = () => {
    setHovered(true);
    gsap.to(titleRef.current, { x: 14, color: "var(--color-bronze)", duration: 0.45, ease: "power2.out" });
    if (lineRef.current)
      gsap.fromTo(lineRef.current, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6, ease: "power2.out" });
    gsap.to(detailRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
    gsap.to(rowRef.current, { backgroundColor: "oklch(0.96 0.008 80 / 0.5)", duration: 0.4 });
  };

  const onLeave = () => {
    setHovered(false);
    gsap.to(titleRef.current, { x: 0, color: "var(--color-charcoal)", duration: 0.4 });
    if (lineRef.current)
      gsap.to(lineRef.current, { drawSVG: "0%", duration: 0.3, ease: "power2.in" });
    gsap.to(detailRef.current, { opacity: 0, y: 5, duration: 0.3 });
    gsap.to(rowRef.current, { backgroundColor: "transparent", duration: 0.4 });
  };

  return (
    <div
      ref={rowRef}
      className="exp-row group cursor-pointer px-5 -mx-5 py-10 border-b border-charcoal/8 transition-none"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="grid md:grid-cols-12 gap-6 items-start">
        <p className="md:col-span-1 font-serif italic text-charcoal/20 text-2xl pt-1">
          {exp.number}
        </p>
        <p
          ref={tagRef}
          className={`md:col-span-2 eyebrow pt-2 transition-colors duration-300 ${
            hovered ? "text-bronze" : "text-bronze/60"
          }`}
        >
          {exp.tag}
        </p>
        <div className="md:col-span-6">
          <h3
            ref={titleRef}
            className="font-serif text-3xl md:text-4xl italic mb-3 transition-none"
          >
            {exp.title}
          </h3>
          <p className="text-charcoal/55 font-light leading-relaxed mb-3">{exp.copy}</p>

          {/* Detail line — appears on hover */}
          <p
            ref={detailRef}
            className="eyebrow text-olive text-[10px] opacity-0 translate-y-1"
          >
            {exp.detail}
          </p>

          {/* DrawSVG underline */}
          <svg className="w-24 mt-4" viewBox="0 0 96 1">
            <line
              ref={lineRef}
              x1="0"
              y1="0.5"
              x2="96"
              y2="0.5"
              stroke="oklch(0.58 0.06 75)"
              strokeWidth="0.8"
            />
          </svg>
        </div>
        <p className="md:col-span-2 eyebrow text-charcoal/40 pt-2">{exp.duration}</p>
        <span
          className={`md:col-span-1 eyebrow pt-2 transition-all duration-400 ${
            hovered ? "text-bronze translate-x-2" : "text-charcoal/25"
          }`}
        >
          →
        </span>
      </div>
    </div>
  );
}

/** Animated path motif — bird/plane tracing a MotionPath arc */
function MotionPathAccent() {
  const ref = useRef<SVGSVGElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.5,
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      }
    );

    if (dotRef.current) {
      gsap.to(dotRef.current, {
        motionPath: {
          path: "#motion-arc",
          align: "#motion-arc",
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
        },
        duration: 5,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });
    }
  }, { scope: ref });

  return (
    <svg
      ref={ref}
      className="w-full h-20 opacity-0"
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
    >
      <path
        id="motion-arc"
        d="M 0 60 Q 300 10 600 40 Q 900 70 1200 20"
        fill="none"
        stroke="oklch(0.58 0.06 75 / 0.12)"
        strokeWidth="0.8"
        strokeDasharray="4 8"
      />
      <circle ref={dotRef} r="4" fill="oklch(0.58 0.06 75 / 0.6)" />
    </svg>
  );
}

function ExperiencesPage() {
  const listRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const titleEl = headRef.current?.querySelector("h2");
    if (titleEl) {
      const split = SplitText.create(titleEl, {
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
          duration: 1.1,
          ease: "tulia-in",
          scrollTrigger: { trigger: headRef.current, start: "top 78%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: listRef });

  useGSAP(() => {
    const rows = Array.from(listRef.current?.querySelectorAll(".exp-row") ?? []);
    if (rows.length) {
      gsap.fromTo(
        rows,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.09,
          duration: 0.9,
          ease: "tulia-in",
          scrollTrigger: { trigger: listRef.current, start: "top 75%" },
        }
      );
    }
  }, { scope: listRef });

  return (
    <PageShell>
      <PageHero
        eyebrow="Experiences"
        title="Journeys, gently curated."
        image={safariImg}
      />

      <section ref={listRef} className="py-36 px-6 max-w-6xl mx-auto">
        <div ref={headRef} className="mb-20">
          <p className="eyebrow text-bronze mb-5">The Collection</p>
          <h2 className="font-serif text-4xl md:text-5xl italic max-w-xl">
            Five ways to meet<br />Tanzania's soul.
          </h2>
        </div>

        {/* MotionPath decorative arc */}
        <MotionPathAccent />

        {/* Experience rows */}
        <div className="border-t border-charcoal/8">
          {experiences.map((e, i) => (
            <ExperienceRow key={e.title} exp={e} index={i} />
          ))}
        </div>
      </section>

      {/* Philosophy banner */}
      <SafariPhilosophyBanner />

      <ContinueJourney
        items={[
          {
            eyebrow: "Wellness",
            title: "Add a Spa Ritual",
            copy: "Close your expedition with botanical bathing.",
            href: "/wellness",
            image: spaImg,
          },
          {
            eyebrow: "Stay",
            title: "Tulia Retreat",
            copy: "Begin and end in the same sanctuary.",
            href: "/hotels/retreat",
            image: retreatImg,
          },
          {
            eyebrow: "Lifestyle",
            title: "Pre-flight Pause",
            copy: "Reserve at Kiota Lounge.",
            href: "/cafes",
            image: cafeImg,
          },
        ]}
      />
    </PageShell>
  );
}

function SafariPhilosophyBanner() {
  const ref = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLBlockquoteElement>(null);

  useGSAP(() => {
    gsap.to(bgRef.current, {
      yPercent: 18,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
    });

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
          stagger: 0.1,
          duration: 1.2,
          ease: "tulia-in",
          scrollTrigger: { trigger: ref.current, start: "top 72%" },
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
        <img src={safariImg} alt="Serengeti" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <p className="eyebrow text-bronze mb-10">The Tulia Way</p>
        <blockquote
          ref={quoteRef}
          className="font-serif text-3xl md:text-5xl italic leading-[1.2]"
        >
          "We do not take you<br />into the wild —<br />we take you back to it."
        </blockquote>
        <p className="eyebrow text-ivory/30 mt-10">— Tulia Experiences Charter</p>
      </div>
    </section>
  );
}
