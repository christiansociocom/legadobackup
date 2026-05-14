import { useEffect, useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(DrawSVGPlugin, SplitText, ScrambleTextPlugin);

export function LuxuryLoader({ onComplete }: { onComplete: () => void }) {
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const svgCircleRef = useRef<SVGCircleElement>(null);
  const svgCircle2Ref = useRef<SVGCircleElement>(null);
  const coordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Ambient circles DrawSVG
    tl.fromTo(svgCircleRef.current,
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 2.4, ease: "power2.inOut" },
      0
    )
    .fromTo(svgCircle2Ref.current,
      { drawSVG: "0%" },
      { drawSVG: "80%", duration: 1.8, ease: "expo.inOut" },
      0.3
    )

    // Logo entrance — scale + letter-spacing
    .fromTo(logoRef.current,
      { opacity: 0, letterSpacing: "0.7em", y: 14, scale: 0.94 },
      { opacity: 1, letterSpacing: "0.25em", y: 0, scale: 1, duration: 1.3, ease: "power3.out" },
      0.5
    )

    // ScrambleText tagline
    .fromTo(taglineRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.01 },
      1.1
    )
    .to(taglineRef.current, {
      scrambleText: {
        text: "Luxury Rooted in Stillness · Tanzania",
        chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ·",
        speed: 0.7,
        revealDelay: 0.3,
      },
      duration: 1.4,
      ease: "none",
    }, 1.1)

    // Progress line
    .fromTo(lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.6, ease: "expo.inOut" },
      0.8
    )

    // Counter
    .to(counterRef.current, {
      innerHTML: 100,
      snap: { innerHTML: 1 },
      duration: 1.8,
      ease: "power2.inOut",
    }, 0.8)

    // Coordinates ScrambleText
    .fromTo(coordRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.01 },
      0.6
    )
    .to(coordRef.current, {
      scrambleText: { text: "3°22'S · 36°41'E · Arusha", chars: "0123456789°'SE·", speed: 0.8 },
      duration: 1.0,
      ease: "none",
    }, 0.6)

    // Curtain exit — split panel wipe
    .to(overlayRef.current, {
      yPercent: -100,
      duration: 1.1,
      ease: "expo.inOut",
      delay: 0.45,
      onComplete,
    });

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-charcoal flex flex-col items-center justify-center select-none"
    >
      {/* DrawSVG decorative rings */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        <circle
          ref={svgCircleRef}
          cx="50" cy="50" r="42"
          fill="none"
          stroke="oklch(0.58 0.06 75 / 0.15)"
          strokeWidth="0.2"
        />
        <circle
          ref={svgCircle2Ref}
          cx="50" cy="50" r="34"
          fill="none"
          stroke="oklch(0.58 0.06 75 / 0.08)"
          strokeWidth="0.12"
        />
        {/* Cross lines */}
        <line x1="50" y1="4" x2="50" y2="96" stroke="oklch(0.58 0.06 75 / 0.04)" strokeWidth="0.1" />
        <line x1="4" y1="50" x2="96" y2="50" stroke="oklch(0.58 0.06 75 / 0.04)" strokeWidth="0.1" />
      </svg>

      {/* Ambient pulsing orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute rounded-full bg-bronze/[0.04]"
            style={{
              width: `${180 + i * 70}px`, height: `${180 + i * 70}px`,
              left: `${12 + i * 14}%`, top: `${8 + i * 11}%`,
              animation: `pulse ${3.5 + i * 0.6}s ease-in-out ${i * 0.4}s infinite alternate`,
            }} />
        ))}
      </div>

      {/* Coordinates */}
      <div ref={coordRef} className="absolute top-12 left-1/2 -translate-x-1/2 eyebrow text-ivory/20 text-[9px] tracking-[0.4em]"
        style={{ opacity: 0 }}>
        3°22'S · 36°41'E · Arusha
      </div>

      {/* Logo */}
      <div ref={logoRef} className="text-ivory font-serif text-6xl md:text-8xl italic mb-5 relative z-10"
        style={{ opacity: 0, letterSpacing: "0.7em" }}>
        Tulia
      </div>

      {/* ScrambleText tagline */}
      <p ref={taglineRef} className="eyebrow text-ivory/30 text-[9px] tracking-[0.45em] mb-10 relative z-10"
        style={{ opacity: 0 }}>
        Luxury Rooted in Stillness
      </p>

      {/* Progress bar */}
      <div className="w-40 h-px bg-ivory/8 mb-4 overflow-hidden relative z-10">
        <div ref={lineRef} className="h-full bg-bronze origin-left" style={{ transform: "scaleX(0)" }} />
      </div>

      {/* Counter */}
      <div className="eyebrow text-bronze/55 text-xs relative z-10">
        <span ref={counterRef}>0</span>%
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 eyebrow text-ivory/12 text-[8px] tracking-[0.5em]">
        Tanzania · Est. 2018
      </div>
    </div>
  );
}
