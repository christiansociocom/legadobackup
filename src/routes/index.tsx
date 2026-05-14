import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-savannah.jpg";
import retreatImg from "@/assets/property-retreat.jpg";
import boutiqueImg from "@/assets/property-boutique.jpg";
import cafeImg from "@/assets/property-cafe.jpg";
import loungeImg from "@/assets/property-lounge.jpg";
import coffeeImg from "@/assets/feature-coffee.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import { PageShell } from "@/components/site/PageShell";
import { BookingBar } from "@/components/site/BookingBar";
import { ContinueJourney } from "@/components/site/ContinueJourney";
import { SectionHeader } from "@/components/site/SectionHeader";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { CustomEase } from "gsap/CustomEase";
import { Observer } from "gsap/Observer";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { GSDevTools } from "gsap/GSDevTools";

gsap.registerPlugin(
  ScrollTrigger,
  SplitText,
  ScrambleTextPlugin,
  CustomEase,
  Observer,
  Flip,
  DrawSVGPlugin,
  MotionPathPlugin,
  MorphSVGPlugin,
  ScrollSmoother,
  useGSAP
);

// ── Custom luxury eases ───────────────────────────────────────────────────────
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");
CustomEase.create("tulia-out", "0.7, 0, 0.84, 0");
CustomEase.create("tulia-slide", "0.25, 1, 0.5, 1");
CustomEase.create("tulia-morph", "0.45, 0.05, 0.55, 0.95");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tulia Group — Luxury Rooted in Stillness · Tanzania" },
      { name: "description", content: "A unified luxury hospitality ecosystem across Tanzania." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const intents = [
  { id: "wellness", label: "Wellness", number: "01", sub: "Botanical rituals & ancestral healing" },
  { id: "honeymoon", label: "Honeymoon", number: "02", sub: "Private dinners under acacia skies" },
  { id: "business", label: "Business", number: "03", sub: "Executive suites & boardroom stillness" },
  { id: "transit", label: "Transit", number: "04", sub: "Kiota Lounge at KIA" },
  { id: "cultural", label: "Cultural", number: "05", sub: "Maasai heritage & living traditions" },
];

const properties = [
  { img: retreatImg, eyebrow: "Sanctuary · Arusha", name: "Tulia Retreat & Spa", copy: "A pastoral hideaway where wellness rituals meet the cadence of African dawns.", href: "/hotels/retreat", number: "01" },
  { img: boutiqueImg, eyebrow: "Boutique · Arusha Town", name: "Tulia Boutique Hotel & Spa", copy: "An urban refuge built around a courtyard of olive trees and stone arches.", href: "/hotels/boutique", number: "02" },
  { img: cafeImg, eyebrow: "Lifestyle · Arusha", name: "Tulia Cafés", copy: "Slow mornings and curated afternoons in town and at the airport.", href: "/cafes", number: "03" },
  { img: loungeImg, eyebrow: "Transit · KIA", name: "Kiota Coffee Lounge", copy: "Kilimanjaro International's elevated sanctuary before takeoff.", href: "/cafes", number: "04" },
];

// ── HERO ──────────────────────────────────────────────────────────────────────
function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const bookingRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineLeftRef = useRef<HTMLDivElement>(null);
  const lineRightRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const svgRingRef = useRef<SVGCircleElement>(null);
  const svgRing2Ref = useRef<SVGCircleElement>(null);
  const morphBlobRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    if (!titleRef.current) return;

    // SplitText — chars with 3D transform origin
    const split = SplitText.create(titleRef.current, {
      type: "chars,words,lines",
      charsClass: "char",
      linesClass: "line-wrap overflow-hidden",
    });
    const subtitleSplit = SplitText.create(subtitleRef.current!, {
      type: "words",
      wordsClass: "word",
    });

    const tl = gsap.timeline({ delay: 0.15 });

    // Cinematic image entrance
    tl.fromTo(imgRef.current,
      { scale: 1.22, filter: "brightness(0.3) saturate(0.5) blur(4px)" },
      { scale: 1.05, filter: "brightness(0.88) saturate(1) blur(0px)", duration: 3.2, ease: "tulia-in" }
    )
    .fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 1.6 }, "-=2.8")

    // DrawSVG rings animate in from 0
    .fromTo(svgRingRef.current,
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 2.2, ease: "power2.inOut" },
      "-=2.4"
    )
    .fromTo(svgRing2Ref.current,
      { drawSVG: "0%" },
      { drawSVG: "75%", duration: 1.8, ease: "expo.out" },
      "-=1.8"
    )

    // Horizontal lines reveal (magazine slash)
    .fromTo([lineLeftRef.current, lineRightRef.current],
      { scaleX: 0 },
      { scaleX: 1, duration: 0.9, ease: "expo.out", stagger: 0.09 },
      "-=1.4"
    )

    // Eyebrow scramble
    .fromTo(eyebrowRef.current, { opacity: 0 }, { opacity: 1, duration: 0.01 }, "-=1.0")
    .to(eyebrowRef.current, {
      scrambleText: { text: "Arusha · Kilimanjaro · Tanzania", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ·", speed: 0.65, revealDelay: 0.2 },
      duration: 1.4, ease: "none",
    }, "<")

    // Chars stagger — cinematic title reveal with 3D
    .fromTo(split.chars,
      { yPercent: 130, opacity: 0, rotationX: -50, transformOrigin: "0% 50% -30px" },
      {
        yPercent: 0, opacity: 1, rotationX: 0,
        duration: 1.1, stagger: { each: 0.022, ease: "power3.out" },
        ease: "tulia-in",
      },
      "-=0.8"
    )

    // Subtitle words float up
    .fromTo(subtitleSplit.words,
      { yPercent: 50, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.025, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(bookingRef.current,
      { yPercent: 35, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.0, ease: "tulia-slide" },
      "-=0.4"
    )
    .fromTo(scrollHintRef.current, { opacity: 0 }, { opacity: 1, duration: 0.7 }, "-=0.3");

    // MorphSVG blob animation (ambient background shape)
    if (morphBlobRef.current) {
      gsap.to(morphBlobRef.current, {
        morphSVG: "M60,20 C80,0 100,10 100,40 C100,70 80,90 60,80 C40,70 20,60 20,40 C20,20 40,40 60,20Z",
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }

    // Live scroll counter
    const updateCounter = () => {
      const pct = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
      if (counterRef.current) counterRef.current.textContent = String(pct).padStart(2, "0");
    };
    window.addEventListener("scroll", updateCounter, { passive: true });

    // Hero image deep parallax
    gsap.to(imgRef.current, {
      yPercent: 35,
      ease: "none",
      scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 2.5 },
    });

    // Title chars drift on scroll
    gsap.to(split.chars, {
      yPercent: -18,
      stagger: 0.008,
      ease: "none",
      scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.8 },
    });

    // SVG rings counter-rotate on scroll
    gsap.to(".hero-ring-svg", {
      rotation: 180,
      ease: "none",
      scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 3 },
    });

    // Scroll hint ambient bob
    gsap.to(scrollHintRef.current, {
      y: 12,
      repeat: -1,
      yoyo: true,
      duration: 1.6,
      ease: "power1.inOut",
    });

    return () => {
      split.revert();
      subtitleSplit.revert();
      window.removeEventListener("scroll", updateCounter);
    };
  }, { scope: heroRef });

  return (
    <header ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      <img
        ref={imgRef}
        src={heroImg}
        alt="Tulia Retreat at golden hour over the Tanzanian savannah"
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
        style={{ transform: "scale(1.22)", filter: "brightness(0.3) saturate(0.5) blur(4px)" }}
      />
      <div ref={overlayRef} className="absolute inset-0 bg-gradient-to-b from-charcoal/15 via-charcoal/30 to-charcoal/85" style={{ opacity: 0 }} />

      {/* Film grain overlay */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none mix-blend-overlay" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: "256px 256px",
      }} />

      {/* DrawSVG decorative rings — animated via DrawSVGPlugin */}
      <svg
        className="hero-ring-svg absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        style={{ opacity: 0.12 }}
      >
        <circle
          ref={svgRingRef}
          cx="50" cy="50" r="38"
          fill="none"
          stroke="oklch(0.58 0.06 75)"
          strokeWidth="0.15"
          strokeDasharray="1 0"
        />
        <circle
          ref={svgRing2Ref}
          cx="50" cy="50" r="30"
          fill="none"
          stroke="oklch(0.72 0.05 75)"
          strokeWidth="0.08"
          strokeDasharray="1 0"
        />
        {/* MorphSVG ambient blob */}
        <path
          ref={morphBlobRef}
          d="M60,15 C85,5 100,20 95,45 C90,70 75,90 55,82 C35,74 15,62 18,40 C21,18 35,25 60,15Z"
          fill="none"
          stroke="oklch(0.58 0.06 75)"
          strokeWidth="0.06"
          opacity="0.5"
        />
      </svg>

      {/* Magazine horizontal lines */}
      <div ref={lineLeftRef} className="absolute left-0 right-1/2 top-[42%] h-px bg-ivory/18 origin-left" style={{ transform: "scaleX(0)" }} />
      <div ref={lineRightRef} className="absolute left-1/2 right-0 top-[42%] h-px bg-ivory/18 origin-right" style={{ transform: "scaleX(0)" }} />

      {/* Coordinate tag */}
      <div className="absolute top-28 left-8 eyebrow text-ivory/25 text-[9px] hidden lg:block">
        <div>3°22'S</div>
        <div>36°41'E</div>
      </div>

      {/* Property count */}
      <div className="absolute top-28 right-8 text-right hidden lg:block">
        <div className="eyebrow text-ivory/25 text-[9px]">Est. 2018</div>
        <div className="eyebrow text-ivory/15 text-[9px] mt-1">6 Properties</div>
      </div>

      {/* Vertical editorial label — left side */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-3">
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-ivory/20 to-transparent" />
        <span className="eyebrow text-ivory/20 text-[8px] [writing-mode:vertical-rl] tracking-[0.4em]">Scroll to Explore</span>
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-ivory/20 to-transparent" />
      </div>

      <div className="relative z-10 text-center text-ivory px-6 max-w-6xl w-full">
        <p ref={eyebrowRef} className="eyebrow text-ivory/55 mb-10 tracking-[0.5em]" style={{ opacity: 0 }}>
          Arusha · Kilimanjaro
        </p>
        <h1
          ref={titleRef}
          className="font-serif text-[clamp(3.5rem,10vw,9.5rem)] leading-[0.90] mb-10 tracking-[-0.025em]"
          style={{ transformStyle: "preserve-3d", perspective: "800px" }}
        >
          Luxury Rooted<br />
          <em className="text-bronze/80 not-italic">in Stillness.</em>
        </h1>
        <p ref={subtitleRef} className="text-ivory/60 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
          A continuous Tanzanian sanctuary where wellness meets African
          elegance — one ecosystem of hotels, cafés, and quiet lounges.
        </p>
      </div>

      <div ref={bookingRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6" style={{ opacity: 0 }}>
        <BookingBar floating />
      </div>

      {/* Scroll indicator with DrawSVG tick ring */}
      <div ref={scrollHintRef} className="absolute bottom-32 right-10 flex flex-col items-center gap-3" style={{ opacity: 0 }}>
        <div className="flex flex-col items-center gap-1">
          <span ref={counterRef} className="font-serif italic text-bronze text-2xl">00</span>
          <span className="eyebrow text-ivory/20 text-[8px]">%</span>
        </div>
        <div className="w-px h-14 bg-gradient-to-b from-ivory/25 to-transparent" />
      </div>
    </header>
  );
}

// ── MARQUEE STRIP ────────────────────────────────────────────────────────────
function MarqueeStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const items = ["Stillness", "Wellness", "Elevation", "Arusha", "Serenity", "Heritage", "Tanzania", "Luxury", "Presence", "Renewal"];

  useGSAP(() => {
    if (!trackRef.current || !track2Ref.current) return;
    const w1 = trackRef.current.scrollWidth / 2;
    const w2 = track2Ref.current.scrollWidth / 2;
    gsap.to(trackRef.current, { x: -w1, duration: 32, ease: "none", repeat: -1 });
    gsap.to(track2Ref.current, { x: w2, duration: 26, ease: "none", repeat: -1 });
  }, { scope: trackRef });

  return (
    <div className="overflow-hidden bg-charcoal py-0 border-y border-ivory/4 select-none">
      <div className="py-4" style={{ overflow: "hidden" }}>
        <div ref={trackRef} className="flex gap-14 whitespace-nowrap">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="eyebrow text-ivory/20 text-xs tracking-[0.4em] flex items-center gap-14">
              {item}
              <span className="text-bronze/30 text-lg leading-none">·</span>
            </span>
          ))}
        </div>
      </div>
      <div className="py-3 border-t border-ivory/3" style={{ overflow: "hidden" }}>
        <div ref={track2Ref} className="flex gap-14 whitespace-nowrap" style={{ direction: "rtl" }}>
          {[...items.slice(4), ...items, ...items.slice(0, 4)].map((item, i) => (
            <span key={i} className="eyebrow text-ivory/10 text-[9px] tracking-[0.35em] flex items-center gap-14">
              {item}
              <span className="text-bronze/20 text-base leading-none">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── FULL-BLEED STATEMENT SECTION ─────────────────────────────────────────────
function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    if (!textRef.current) return;
    const split = SplitText.create(textRef.current, { type: "lines", linesClass: "overflow-hidden block" });
    gsap.fromTo(split.lines,
      { yPercent: 105 },
      {
        yPercent: 0, stagger: 0.12, duration: 1.3, ease: "tulia-in",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" }
      }
    );

    if (lineRef.current) {
      gsap.fromTo(lineRef.current,
        { drawSVG: "0%" },
        {
          drawSVG: "100%", duration: 1.8, ease: "expo.inOut",
          scrollTrigger: { trigger: sectionRef.current, start: "top 68%" }
        }
      );
    }

    return () => split.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-52 px-6 bg-ivory overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start gap-8 mb-16">
          <p className="eyebrow text-bronze mt-2 shrink-0">Philosophy</p>
          <svg className="flex-1 h-px" viewBox="0 0 100 1" preserveAspectRatio="none">
            <line ref={lineRef} x1="0" y1="0.5" x2="100" y2="0.5" stroke="oklch(0.58 0.06 75)" strokeWidth="0.5" />
          </svg>
          <span className="eyebrow text-charcoal/20 mt-2 shrink-0">001</span>
        </div>
        <h2
          ref={textRef}
          className="font-serif text-[clamp(2.8rem,7vw,7rem)] italic leading-[1.02] tracking-[-0.02em] max-w-5xl text-charcoal"
        >
          True luxury is not abundance.<br />
          It is the art of the pause —<br />
          <em className="not-italic text-bronze/70">stillness, given form.</em>
        </h2>
      </div>
    </section>
  );
}

// ── HORIZONTAL SCROLL COLLECTION ─────────────────────────────────────────────
function CollectionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (headRef.current) {
      const titleEl = headRef.current.querySelector("h2");
      if (titleEl) {
        const split = SplitText.create(titleEl, { type: "lines", linesClass: "overflow-hidden block" });
        gsap.fromTo(split.lines,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0, opacity: 1, stagger: 0.1, duration: 1.1, ease: "tulia-in",
            scrollTrigger: { trigger: headRef.current, start: "top 80%" }
          }
        );
        return () => split.revert();
      }
    }
  }, { scope: sectionRef });

  useGSAP(() => {
    const cards = trackRef.current?.children ? Array.from(trackRef.current.children) : [];

    // Initial stagger entrance
    gsap.fromTo(cards,
      { opacity: 0, y: 120, scale: 0.90, rotationY: 10 },
      {
        opacity: 1, y: 0, scale: 1, rotationY: 0,
        stagger: { each: 0.18, ease: "power1.inOut" },
        duration: 1.4, ease: "tulia-in",
        scrollTrigger: { trigger: trackRef.current, start: "top 78%" }
      }
    );

    // Parallax offset per card
    cards.forEach((card, i) => {
      const dir = i % 2 === 1 ? -12 : 8;
      gsap.to(card, {
        yPercent: dir,
        ease: "none",
        scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1.4 }
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-44 px-6 max-w-7xl mx-auto">
      <div ref={headRef} className="mb-28">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <p className="eyebrow text-bronze mb-5">The Collection</p>
            <h2 className="font-serif text-5xl md:text-7xl italic leading-[0.95] max-w-lg">
              Your seamless<br /><em className="not-italic text-charcoal/35">Tanzanian</em> journey.
            </h2>
          </div>
          <div className="md:text-right">
            <p className="text-charcoal/45 font-light max-w-xs leading-relaxed text-sm mb-7">
              From Kilimanjaro to the Arusha plains, Tulia threads luxury through every pause.
            </p>
            <Link to="/hotels" className="inline-flex items-center gap-3 eyebrow border-b border-bronze pb-1 hover:text-bronze transition-colors group">
              View all
              <span className="w-6 h-px bg-bronze inline-block group-hover:w-12 transition-all duration-400" />
            </Link>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
        {properties.map((p, i) => (
          <PropertyCard key={p.name} property={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function PropertyCard({ property, index }: { property: typeof properties[0]; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const onEnter = () => {
    setHovered(true);
    gsap.to(imgRef.current, { scale: 1.10, duration: 1.6, ease: "tulia-slide" });
    gsap.to(overlayRef.current, { opacity: 0.65, duration: 0.7 });
    gsap.to(nameRef.current, { color: "var(--color-bronze)", x: 8, duration: 0.45, ease: "power2.out" });
    gsap.to(revealRef.current, { yPercent: 0, duration: 0.65, ease: "tulia-slide" });
  };

  const onLeave = () => {
    setHovered(false);
    gsap.to(imgRef.current, { scale: 1, duration: 1.6, ease: "tulia-slide" });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.6 });
    gsap.to(nameRef.current, { color: "var(--color-charcoal)", x: 0, duration: 0.4 });
    gsap.to(revealRef.current, { yPercent: 105, duration: 0.5, ease: "power3.in" });
  };

  return (
    <Link
      ref={cardRef}
      to={property.href}
      className={`group block ${index % 2 === 1 ? "md:mt-36" : ""}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="flex items-center justify-between mb-6">
        <p className="eyebrow text-bronze">{property.eyebrow}</p>
        <span className="font-serif italic text-charcoal/15 text-5xl">{property.number}</span>
      </div>

      <div className="overflow-hidden aspect-[4/5] mb-8 bg-sand relative">
        <img ref={imgRef} src={property.img} alt={property.name} loading="lazy"
          className="w-full h-full object-cover will-change-transform" />
        <div ref={overlayRef} className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0" />

        {/* Slide-up reveal panel */}
        <div ref={revealRef} className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-charcoal/90 to-transparent"
          style={{ transform: "translateY(105%)" }}>
          <p className="text-ivory/80 font-light text-sm leading-relaxed mb-5">{property.copy}</p>
          <div className="flex items-center gap-3">
            <span className="eyebrow text-bronze text-[9px]">Explore</span>
            <div className="flex-1 h-px bg-bronze/50" />
            <span className="text-ivory/50 text-lg">↗</span>
          </div>
        </div>
      </div>

      <h3 ref={nameRef} className="font-serif text-3xl md:text-4xl italic mb-3 transition-none">
        {property.name}
      </h3>
      <p className="text-charcoal/40 text-sm font-light leading-relaxed max-w-xs">{property.copy}</p>
    </Link>
  );
}

// ── SMART JOURNEY — Observer-powered vertical accordion ──────────────────────
function SmartJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIntent, setActiveIntent] = useState<string | null>(null);
  const [hoveredIntent, setHoveredIntent] = useState<string | null>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  const intentImages: Record<string, string> = {
    wellness: spaImg,
    honeymoon: retreatImg,
    business: boutiqueImg,
    transit: loungeImg,
    cultural: coffeeImg,
  };

  useGSAP(() => {
    const titleEl = sectionRef.current?.querySelector(".journey-title");
    if (titleEl) {
      const split = SplitText.create(titleEl, { type: "chars,words" });
      gsap.fromTo(split.chars,
        { opacity: 0, y: 45, rotationX: -30, transformOrigin: "0% 50%" },
        {
          opacity: 1, y: 0, rotationX: 0,
          stagger: 0.018, duration: 1.0, ease: "tulia-in",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
        }
      );
      return () => split.revert();
    }
  }, { scope: sectionRef });

  useGSAP(() => {
    const items = sectionRef.current?.querySelectorAll(".intent-row");
    if (items) {
      gsap.fromTo(Array.from(items),
        { opacity: 0, x: -70 },
        {
          opacity: 1, x: 0, stagger: 0.09, duration: 0.9, ease: "tulia-in",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" }
        }
      );
    }
  }, { scope: sectionRef });

  const handleEnter = (id: string) => {
    setHoveredIntent(id);
    if (bgImgRef.current) {
      gsap.to(bgImgRef.current, {
        opacity: 0.12,
        scale: 1.04,
        duration: 0.7,
        ease: "power2.out",
        onStart: () => {
          if (bgImgRef.current) bgImgRef.current.src = intentImages[id];
        }
      });
    }
  };

  const handleLeave = () => {
    setHoveredIntent(null);
    if (bgImgRef.current) {
      gsap.to(bgImgRef.current, { opacity: 0, scale: 1, duration: 0.5, ease: "power2.in" });
    }
  };

  return (
    <section ref={sectionRef} className="bg-charcoal text-ivory py-44 px-6 relative overflow-hidden">
      {/* Abstract rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-ivory/[0.03] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-bronze/[0.04] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-ivory/[0.04] pointer-events-none" />

      {/* Dynamic background image on hover */}
      <img
        ref={bgImgRef}
        src={spaImg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 will-change-transform"
        aria-hidden
      />
      <div className="absolute inset-0 bg-charcoal/60 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        {/* Left */}
        <div>
          <p className="eyebrow text-bronze mb-9">The Smart Journey</p>
          <h2 className="journey-title font-serif text-5xl md:text-6xl italic mb-12 leading-[0.95]"
            style={{ perspective: "600px", transformStyle: "preserve-3d" }}>
            What brings you<br />to our soil?
          </h2>
          <p className="text-ivory/40 font-light max-w-sm leading-relaxed text-base">
            Choose an intent and we'll weave hotel, café, lounge, and ritual
            into one curated thread — tailored to your moment.
          </p>

          {/* Animated DrawSVG arrow */}
          <svg className="mt-14 w-24" viewBox="0 0 96 24" fill="none">
            <line x1="0" y1="12" x2="80" y2="12" stroke="oklch(0.58 0.06 75)" strokeWidth="1"
              className="draw-arrow-line" />
            <polyline points="68,4 80,12 68,20" fill="none" stroke="oklch(0.58 0.06 75)" strokeWidth="1" />
          </svg>
        </div>

        {/* Right — intent list */}
        <div className="space-y-0">
          {intents.map((intent, i) => (
            <Link
              key={intent.id}
              to="/journey"
              search={{ intent: intent.id } as never}
              className={`intent-row flex items-center justify-between py-8 border-b transition-all duration-400 group ${
                i === 0 ? "border-t border-ivory/8" : "border-ivory/8"
              }`}
              onMouseEnter={() => handleEnter(intent.id)}
              onMouseLeave={handleLeave}
              style={{ opacity: 0 }}
            >
              <div className="flex items-center gap-8">
                <span className={`font-serif italic text-sm transition-colors duration-300 ${hoveredIntent === intent.id ? "text-bronze" : "text-ivory/20"}`}>
                  {intent.number}
                </span>
                <div>
                  <span className={`font-serif text-3xl md:text-4xl italic block transition-all duration-400 ${hoveredIntent === intent.id ? "text-ivory translate-x-3" : "text-ivory/55"}`}>
                    {intent.label}
                  </span>
                  <span className={`eyebrow text-[9px] transition-all duration-300 ${hoveredIntent === intent.id ? "text-bronze opacity-100" : "text-ivory/20 opacity-0"}`}>
                    {intent.sub}
                  </span>
                </div>
              </div>
              <div className={`w-8 h-px bg-bronze transition-all duration-500 ${hoveredIntent === intent.id ? "w-16 opacity-100" : "opacity-0"}`} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── STATS with AnimatedRing (DrawSVG) ─────────────────────────────────────────
function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stats = [
    { value: 240, suffix: "+", label: "Guest Rooms", desc: "Across all properties" },
    { value: 9.8, suffix: "/10", label: "Guest Score", desc: "Average satisfaction" },
    { value: 6, suffix: "", label: "Properties", desc: "Arusha & KIA" },
    { value: 2018, suffix: "", label: "Est.", desc: "Years of excellence" },
  ];

  useGSAP(() => {
    stats.forEach((stat, i) => {
      const el = document.getElementById(`stat-v-${i}`);
      const ringEl = document.getElementById(`stat-ring-${i}`);
      if (!el) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
        onEnter: () => {
          // Counter
          gsap.fromTo({ val: 0 }, { val: stat.value }, {
            val: stat.value,
            duration: 2.4,
            ease: "power2.out",
            snap: { val: stat.value % 1 === 0 ? 1 : 0.1 },
            onUpdate: function () {
              el.textContent = String(
                stat.value % 1 !== 0
                  ? ((this as any).targets()[0].val).toFixed(1)
                  : Math.round((this as any).targets()[0].val)
              );
            },
          });
          // Ring DrawSVG
          if (ringEl) {
            gsap.fromTo(ringEl, { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.2, ease: "power2.inOut", delay: i * 0.1 });
          }
        }
      });
    });

    const items = sectionRef.current?.querySelectorAll(".stat-block");
    if (items) {
      gsap.fromTo(Array.from(items),
        { opacity: 0, y: 55, scale: 0.93 },
        {
          opacity: 1, y: 0, scale: 1, stagger: 0.14, duration: 1.1, ease: "tulia-in",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-36 px-6 bg-sand/30 border-y border-charcoal/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-0 md:divide-x md:divide-charcoal/6">
          {stats.map((stat, i) => (
            <div key={i} className="stat-block text-center px-6 md:px-10" style={{ opacity: 0 }}>
              {/* DrawSVG animated ring behind number */}
              <div className="relative w-28 h-28 mx-auto mb-6">
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="oklch(0.58 0.06 75 / 0.08)" strokeWidth="3" />
                  <circle
                    id={`stat-ring-${i}`}
                    cx="50" cy="50" r="44"
                    fill="none"
                    stroke="oklch(0.58 0.06 75)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="276"
                    strokeDashoffset="276"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="font-serif text-3xl italic text-charcoal">
                    <span id={`stat-v-${i}`}>0</span>
                    <span className="text-bronze text-xl">{stat.suffix}</span>
                  </div>
                </div>
              </div>
              <p className="eyebrow text-charcoal mb-1.5">{stat.label}</p>
              <p className="text-charcoal/35 text-xs font-light">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FULL-BLEED EDITORIAL — MotionPath particle orbit ──────────────────────────
function EditorialFullBleed() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const orbitDotRef = useRef<HTMLDivElement>(null);
  const orbitPathRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    // Clip-path reveal
    gsap.fromTo(imgRef.current,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.6, ease: "expo.inOut",
        scrollTrigger: { trigger: imgRef.current, start: "top 72%" }
      }
    );

    // Parallax
    gsap.to(imgRef.current, {
      yPercent: -20,
      ease: "none",
      scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 2 }
    });

    // Text SplitText reveal
    if (textRef.current) {
      const titleEl = textRef.current.querySelector("h2");
      if (titleEl) {
        const split = SplitText.create(titleEl, { type: "lines", linesClass: "overflow-hidden block" });
        gsap.fromTo(split.lines,
          { yPercent: 100 },
          {
            yPercent: 0, stagger: 0.09, duration: 1.1, ease: "tulia-in",
            scrollTrigger: { trigger: textRef.current, start: "top 72%" }
          }
        );
        return () => split.revert();
      }
    }
  }, { scope: sectionRef });

  // MotionPath orbit animation
  useGSAP(() => {
    if (!orbitDotRef.current || !orbitPathRef.current) return;
    gsap.to(orbitDotRef.current, {
      motionPath: {
        path: orbitPathRef.current,
        align: orbitPathRef.current,
        alignOrigin: [0.5, 0.5],
        autoRotate: true,
      },
      duration: 12,
      ease: "none",
      repeat: -1,
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-44 bg-olive text-ivory overflow-hidden relative">
      {/* MotionPath SVG orbit — decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-10" viewBox="0 0 200 200">
          <ellipse cx="100" cy="100" rx="90" ry="60" fill="none" stroke="oklch(0.84 0.05 75)" strokeWidth="0.5" />
          <path
            ref={orbitPathRef}
            d="M 10,100 A 90,60 0 1,1 190,100 A 90,60 0 1,1 10,100"
            fill="none"
            stroke="none"
          />
        </svg>
        <div
          ref={orbitDotRef}
          className="absolute w-2 h-2 rounded-full bg-bronze"
          style={{ right: "250px", top: "50%", opacity: 0.5 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        {/* Image with clip-path */}
        <div className="relative order-2 lg:order-1 overflow-hidden">
          <img
            ref={imgRef}
            src={coffeeImg}
            alt="Kiota Coffee Lounge"
            loading="lazy"
            className="w-full aspect-[4/5] object-cover will-change-transform"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          />
          <div className="absolute -bottom-8 -right-6 bg-charcoal text-ivory p-8 shadow-editorial hidden lg:block">
            <p className="eyebrow text-bronze text-[9px] mb-2">Kilimanjaro International</p>
            <p className="font-serif text-2xl italic">KIA Lounge</p>
            <p className="eyebrow text-ivory/30 text-[8px] mt-2">Pre-flight sanctuary</p>
          </div>
        </div>

        {/* Text */}
        <div ref={textRef} className="order-1 lg:order-2">
          <p className="eyebrow text-ivory/35 mb-9">Continue Your Journey</p>
          <h2 className="font-serif text-5xl md:text-6xl italic leading-[0.97] mb-12">
            Arriving at<br />Kilimanjaro<br /><em className="not-italic text-bronze/75">International?</em>
          </h2>
          <p className="text-ivory/45 text-lg font-light leading-relaxed mb-14 max-w-sm">
            Our Kiota Coffee sanctuary awaits your arrival. Pre-book your
            transfer and lounge access to begin your journey in stillness.
          </p>
          <ul className="space-y-0">
            {["Airport Transfer to Arusha", "Kiota Lounge Access · KIA", "Welcome Spa Ritual at Retreat"].map((item, i) => (
              <li key={i} className="flex items-center justify-between py-6 border-b border-ivory/8 group">
                <div className="flex items-center gap-5">
                  <span className="font-serif italic text-ivory/15 text-xl">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-light text-ivory/70 group-hover:text-ivory transition-colors duration-300">{item}</span>
                </div>
                <button className="eyebrow text-bronze text-[9px] border-b border-bronze/30 pb-px hover:border-bronze transition-colors">
                  Add +
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIAL — Full bleed with large typographic background ────────────────
function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const authorRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const bgWordRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    // DrawSVG line
    if (lineRef.current) {
      gsap.fromTo(lineRef.current,
        { drawSVG: "0%" },
        {
          drawSVG: "100%", duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
        }
      );
    }

    // Background word parallax
    gsap.to(bgWordRef.current, {
      xPercent: -15,
      ease: "none",
      scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 2 }
    });

    if (quoteRef.current) {
      const split = SplitText.create(quoteRef.current, { type: "words", wordsClass: "word" });
      gsap.fromTo(split.words,
        { opacity: 0, y: 30, skewY: 2 },
        {
          opacity: 1, y: 0, skewY: 0, stagger: 0.02, duration: 0.85, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 68%" }
        }
      );
      gsap.fromTo(authorRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.7, delay: 0.4,
          scrollTrigger: { trigger: sectionRef.current, start: "top 68%" }
        }
      );
      return () => split.revert();
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-56 px-6 relative overflow-hidden bg-ivory">
      {/* Large typographic background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
        <span ref={bgWordRef} className="font-serif italic text-[22vw] text-sand/60 whitespace-nowrap leading-none">
          Tulia
        </span>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="flex justify-center gap-1 mb-14 text-bronze/80">
          {[0,1,2,3,4].map(i => <span key={i} className="text-2xl">★</span>)}
        </div>
        <svg className="w-16 mx-auto mb-16" viewBox="0 0 80 2">
          <line ref={lineRef} x1="0" y1="1" x2="80" y2="1" stroke="oklch(0.58 0.06 75)" strokeWidth="1.5" />
        </svg>
        <blockquote ref={quoteRef}
          className="font-serif text-4xl md:text-[3.5rem] italic leading-[1.2] text-charcoal/75 mb-16 max-w-4xl mx-auto">
          "It felt as though the world slowed down the moment I stepped onto the
          terrace. Tulia isn't a hotel — it is a profound state of being."
        </blockquote>
        <div ref={authorRef} style={{ opacity: 0 }}>
          <cite className="not-italic eyebrow text-charcoal block mb-2">Elena R. · Zurich</cite>
          <p className="eyebrow text-charcoal/30">Tulia Guest Score · 9.8 / 10</p>
        </div>
      </div>
    </section>
  );
}

// ── EXPERIENCES BENTO GRID — Flip layout ─────────────────────────────────────
function ExperiencesGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeExp, setActiveExp] = useState<number | null>(null);

  const experiences = [
    { label: "Sunrise Yoga", sub: "On the deck · Retreat", color: "bg-olive", textColor: "text-ivory", img: spaImg, large: true },
    { label: "Kiota Coffee", sub: "Airport Lounge · KIA", color: "bg-sand", textColor: "text-charcoal", img: coffeeImg, large: false },
    { label: "Hammam Ritual", sub: "Boutique Spa", color: "bg-charcoal", textColor: "text-ivory", img: retreatImg, large: false },
    { label: "Spice Garden", sub: "Boutique · Arusha", color: "bg-bronze/90", textColor: "text-ivory", img: cafeImg, large: false },
  ];

  useGSAP(() => {
    const cells = gridRef.current?.querySelectorAll(".bento-cell");
    if (cells) {
      gsap.fromTo(Array.from(cells),
        { opacity: 0, scale: 0.90, y: 50 },
        {
          opacity: 1, scale: 1, y: 0,
          stagger: { each: 0.12, from: "start" },
          duration: 1.1, ease: "tulia-in",
          scrollTrigger: { trigger: gridRef.current, start: "top 75%" }
        }
      );
    }
  }, { scope: sectionRef });

  const handleCellEnter = (i: number) => {
    setActiveExp(i);
    const cells = gridRef.current?.querySelectorAll(".bento-cell");
    if (cells) {
      Array.from(cells).forEach((cell, idx) => {
        if (idx !== i) {
          gsap.to(cell, { scale: 0.97, opacity: 0.7, duration: 0.4, ease: "power2.out" });
        }
      });
      gsap.to(cells[i], { scale: 1.02, duration: 0.5, ease: "tulia-slide" });
    }
  };

  const handleCellLeave = () => {
    setActiveExp(null);
    const cells = gridRef.current?.querySelectorAll(".bento-cell");
    if (cells) {
      Array.from(cells).forEach(cell => {
        gsap.to(cell, { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" });
      });
    }
  };

  return (
    <section ref={sectionRef} className="py-36 px-6 bg-sand/15">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-18 gap-6">
          <div>
            <p className="eyebrow text-bronze mb-4">Daily Rituals</p>
            <h2 className="font-serif text-4xl md:text-5xl italic">Experiences</h2>
          </div>
          <Link to="/experiences" className="eyebrow border-b border-charcoal/25 pb-1 hover:text-bronze hover:border-bronze transition-all hidden md:block">
            View all →
          </Link>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-4 auto-rows-[280px] gap-4">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`bento-cell relative overflow-hidden cursor-pointer ${exp.large ? "md:col-span-2 md:row-span-2" : ""} ${exp.color}`}
              style={{ opacity: 0 }}
              onMouseEnter={() => handleCellEnter(i)}
              onMouseLeave={handleCellLeave}
            >
              <img
                src={exp.img}
                alt={exp.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-65 transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className={`eyebrow ${exp.textColor} text-[9px] mb-2 opacity-60`}>{exp.sub}</p>
                <h3 className={`font-serif text-2xl italic ${exp.textColor}`}>{exp.label}</h3>
              </div>
              {/* Corner accent */}
              <div className={`absolute top-4 right-4 w-6 h-6 border border-current opacity-20 transition-opacity duration-300 ${activeExp === i ? "opacity-50" : ""}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <MarqueeStrip />
      <StatementSection />
      <CollectionSection />
      <SmartJourneySection />
      <StatsSection />
      <EditorialFullBleed />
      <ExperiencesGrid />
      <TestimonialSection />
      <ContinueJourney
        items={[
          { eyebrow: "Wellness", title: "Ancestral Healing Rituals", copy: "African botanical treatments designed to recalibrate the modern traveler.", href: "/wellness", image: spaImg },
          { eyebrow: "Lifestyle", title: "The Art of the Pause", copy: "Reserve a private tasting at Tulia Café before your next flight.", href: "/cafes", image: cafeImg },
        ]}
      />
    </PageShell>
  );
}
