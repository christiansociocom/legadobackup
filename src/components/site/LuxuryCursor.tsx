import { useEffect, useRef } from "react";
import gsap from "gsap";

export function LuxuryCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const trail = Array.from({ length: 6 });

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(dot, { x: mouseX - 4, y: mouseY - 4, duration: 0.08, ease: "none" });

      // Trail dots — delayed cascade
      trailRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          x: mouseX - 2.5,
          y: mouseY - 2.5,
          duration: 0.15 + i * 0.06,
          ease: "power2.out",
          opacity: (6 - i) / 9,
        });
      });
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      gsap.set(ring, { x: ringX - 22, y: ringY - 22 });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const onEnterLink = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      gsap.to(ring, { scale: 2.2, opacity: 0.4, borderColor: "oklch(0.58 0.06 75)", duration: 0.35 });
      gsap.to(dot, { scale: 0, duration: 0.2 });

      // Magnetic pull effect
      const rect = target.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      gsap.to(ring, { x: centerX - 22, y: centerY - 22, duration: 0.4, ease: "power2.out", overwrite: false });
    };

    const onLeaveLink = () => {
      gsap.to(ring, { scale: 1, opacity: 1, borderColor: "oklch(0.58 0.06 75 / 0.7)", duration: 0.35 });
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    const onEnterImg = () => {
      gsap.to(ring, { scale: 3.2, borderColor: "oklch(0.58 0.06 75 / 0.5)", duration: 0.5, ease: "power2.out" });
      gsap.to(dot, { scale: 0, duration: 0.2 });
      if (labelRef.current) {
        gsap.fromTo(labelRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3 });
      }
    };

    const onLeaveImg = () => {
      gsap.to(ring, { scale: 1, borderColor: "oklch(0.58 0.06 75 / 0.7)", duration: 0.4 });
      gsap.to(dot, { scale: 1, duration: 0.2 });
      if (labelRef.current) gsap.to(labelRef.current, { opacity: 0, duration: 0.2 });
    };

    const onMouseDown = () => {
      gsap.to([dot, ring], { scale: 0.7, duration: 0.15 });
    };
    const onMouseUp = () => {
      gsap.to(dot, { scale: 1, duration: 0.3, ease: "back.out(3)" });
      gsap.to(ring, { scale: 1, duration: 0.35, ease: "back.out(2)" });
    };

    const addListeners = () => {
      document.querySelectorAll("a, button").forEach(el => {
        el.addEventListener("mouseenter", onEnterLink);
        el.addEventListener("mouseleave", onLeaveLink);
      });
      document.querySelectorAll("img, video, .bento-cell").forEach(el => {
        el.addEventListener("mouseenter", onEnterImg);
        el.addEventListener("mouseleave", onLeaveImg);
      });
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);
    addListeners();

    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Trail dots */}
      {trail.map((_, i) => (
        <div
          key={i}
          ref={el => { if (el) trailRefs.current[i] = el; }}
          className="fixed top-0 left-0 z-[198] w-1.5 h-1.5 rounded-full bg-bronze pointer-events-none hidden md:block"
          style={{ transform: "translate(-100px, -100px)", opacity: 0 }}
        />
      ))}

      {/* Main dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[200] w-2 h-2 rounded-full bg-bronze pointer-events-none hidden md:block"
        style={{ transform: "translate(-100px, -100px)" }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[199] w-11 h-11 rounded-full border border-bronze/70 pointer-events-none hidden md:flex items-center justify-center"
        style={{ transform: "translate(-100px, -100px)" }}
      >
        <div
          ref={labelRef}
          className="absolute eyebrow text-bronze text-[8px] opacity-0 whitespace-nowrap font-semibold tracking-[0.3em]"
        >
          Explore
        </div>
      </div>
    </>
  );
}
