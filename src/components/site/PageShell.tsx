import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { FloatingConcierge } from "./FloatingConcierge";
import { LuxuryLoader } from "./LuxuryLoader";
import { LuxuryCursor } from "./LuxuryCursor";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, useGSAP);

export function PageShell({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const smootherRef = useRef<ScrollSmoother | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [showLoader] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem("tulia-loaded");
  });

  const handleLoaderComplete = () => {
    setLoaded(true);
    sessionStorage.setItem("tulia-loaded", "1");
    setTimeout(() => {
      ScrollTrigger.refresh();
      if (smootherRef.current) smootherRef.current.refresh();
    }, 120);
  };

  useEffect(() => {
    if (!showLoader) setLoaded(true);
  }, [showLoader]);

  useGSAP(() => {
    if (!loaded) return;
    if (!wrapperRef.current || !contentRef.current) return;

    // Only on desktop — ScrollSmoother degrades on mobile
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    smootherRef.current = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 1.4,
      effects: true,
      smoothTouch: 0.1,
      normalizeScroll: true,
    });

    return () => {
      smootherRef.current?.kill();
    };
  }, { dependencies: [loaded] });

  return (
    <div className="min-h-screen bg-ivory text-charcoal overflow-x-hidden">
      {showLoader && !loaded && (
        <LuxuryLoader onComplete={handleLoaderComplete} />
      )}
      <LuxuryCursor />

      {/* ScrollSmoother wrapper */}
      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef}>
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </div>

      <FloatingConcierge />
    </div>
  );
}

export function PageHero({
  eyebrow, title, intro, image,
}: {
  eyebrow: string; title: string; intro?: string; image: string;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    if (!titleRef.current) return;
    const split = SplitText.create(titleRef.current, { type: "lines", linesClass: "overflow-hidden block" });
    const tl = gsap.timeline({ delay: 0.2 });

    tl.fromTo(imgRef.current,
      { scale: 1.1, filter: "brightness(0.5) saturate(0.7)" },
      { scale: 1.02, filter: "brightness(0.75) saturate(1)", duration: 2.4, ease: "power2.out" }
    )
    .fromTo(split.lines,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, stagger: 0.1, duration: 1.1, ease: "power3.out" },
      "-=1.8"
    );

    gsap.to(imgRef.current, {
      yPercent: 22,
      ease: "none",
      scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 2 }
    });

    return () => split.revert();
  }, { scope: heroRef });

  return (
    <header ref={heroRef} className="relative h-[72vh] min-h-[540px] flex items-center justify-center overflow-hidden">
      <img
        ref={imgRef}
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
        style={{ transform: "scale(1.1)", filter: "brightness(0.5) saturate(0.7)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-charcoal/35 to-charcoal/70" />

      {/* Film grain */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: "256px 256px",
      }} />

      <div className="relative z-10 text-center text-ivory px-6 max-w-4xl">
        <p className="eyebrow text-ivory/65 mb-7 animate-[reveal-up_0.8s_0.3s_both]">{eyebrow}</p>
        <h1 ref={titleRef} className="font-serif text-5xl md:text-7xl italic leading-[1.05] mb-7"
          style={{ perspective: "600px" }}>
          {title}
        </h1>
        {intro && (
          <p className="text-ivory/65 font-light leading-relaxed max-w-xl mx-auto animate-[reveal-up_0.9s_0.8s_both]">
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}
