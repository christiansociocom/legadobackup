import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);

type Item = {
  eyebrow: string;
  title: string;
  copy: string;
  href: string;
  image: string;
};

export function ContinueJourney({ items }: { items: Item[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    // DrawSVG divider line
    if (dividerRef.current) {
      gsap.fromTo(dividerRef.current,
        { drawSVG: "50% 50%" },
        {
          drawSVG: "0% 100%",
          duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: headRef.current, start: "top 82%" }
        }
      );
    }

    // Head reveal
    const titleEl = headRef.current?.querySelector("h2");
    if (titleEl) {
      const split = SplitText.create(titleEl, { type: "lines", linesClass: "overflow-hidden block" });
      gsap.fromTo(split.lines,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0, opacity: 1, stagger: 0.1, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: headRef.current, start: "top 82%" }
        }
      );
      return () => split.revert();
    }
  }, { scope: sectionRef });

  useGSAP(() => {
    if (gridRef.current) {
      gsap.fromTo(Array.from(gridRef.current.children),
        { opacity: 0, y: 70, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, stagger: 0.18, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 80%" }
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-44 px-6 max-w-7xl mx-auto">
      <div ref={headRef} className="text-center mb-24">
        <p className="eyebrow text-bronze mb-6">Continue Your Journey</p>
        <svg className="w-24 mx-auto mb-10" viewBox="0 0 96 2">
          <line ref={dividerRef} x1="0" y1="1" x2="96" y2="1"
            stroke="oklch(0.58 0.06 75)" strokeWidth="1" />
        </svg>
        <h2 className="font-serif text-3xl md:text-4xl italic">Curated for you</h2>
      </div>
      <div
        ref={gridRef}
        className={`grid gap-12 ${items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}
      >
        {items.map(it => <JourneyCard key={it.title} item={it} />)}
      </div>
    </section>
  );
}

function JourneyCard({ item }: { item: Item }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  const onEnter = () => {
    gsap.to(imgRef.current, { scale: 1.09, duration: 1.3, ease: "power2.out" });
    gsap.to(maskRef.current, { opacity: 0.55, duration: 0.55 });
    if (titleRef.current) gsap.to(titleRef.current, { color: "var(--color-bronze)", x: 6, duration: 0.4 });
    gsap.to(arrowRef.current, { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
    // DrawSVG line reveal
    if (lineRef.current) {
      gsap.fromTo(lineRef.current, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.5, ease: "power2.out" });
    }
  };

  const onLeave = () => {
    gsap.to(imgRef.current, { scale: 1, duration: 1.3, ease: "power2.out" });
    gsap.to(maskRef.current, { opacity: 0.18, duration: 0.5 });
    if (titleRef.current) gsap.to(titleRef.current, { color: "var(--color-charcoal)", x: 0, duration: 0.4 });
    gsap.to(arrowRef.current, { x: 12, opacity: 0, duration: 0.3 });
    if (lineRef.current) {
      gsap.to(lineRef.current, { drawSVG: "0%", duration: 0.3 });
    }
  };

  return (
    <Link ref={cardRef} to={item.href} className="group block" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <div className="relative overflow-hidden aspect-[4/3] mb-8">
        <img ref={imgRef} src={item.image} alt={item.title} loading="lazy"
          className="w-full h-full object-cover will-change-transform" />
        <div ref={maskRef} className="absolute inset-0 veil-bottom opacity-18" />
        <div ref={arrowRef}
          className="absolute bottom-5 right-5 w-10 h-10 border border-ivory/50 flex items-center justify-center opacity-0"
          style={{ transform: "translateX(12px)" }}>
          <span className="text-ivory text-sm">↗</span>
        </div>
      </div>

      <p className="eyebrow text-bronze mb-2.5">{item.eyebrow}</p>
      <h3 ref={titleRef} className="font-serif text-2xl italic mb-3 transition-none">
        {item.title}
      </h3>
      <p className="text-sm text-charcoal/50 font-light leading-relaxed mb-5">{item.copy}</p>

      {/* DrawSVG underline on hover */}
      <svg className="w-full h-px overflow-visible" viewBox="0 0 100 1" preserveAspectRatio="none">
        <line ref={lineRef} x1="0" y1="0.5" x2="100" y2="0.5"
          stroke="oklch(0.58 0.06 75)" strokeWidth="0.5" />
      </svg>
    </Link>
  );
}
