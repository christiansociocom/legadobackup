import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, useGSAP);

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);
  const colsRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    // DrawSVG divider
    if (dividerRef.current) {
      gsap.fromTo(dividerRef.current,
        { drawSVG: "50% 50%" },
        {
          drawSVG: "0% 100%",
          duration: 1.6, ease: "expo.inOut",
          scrollTrigger: { trigger: footerRef.current, start: "top 85%" }
        }
      );
    }

    // Logo ScrambleText
    if (logoRef.current) {
      ScrollTrigger.create({
        trigger: footerRef.current,
        start: "top 82%",
        once: true,
        onEnter: () => {
          gsap.fromTo(logoRef.current, { opacity: 0 }, { opacity: 1, duration: 0.01 });
          gsap.to(logoRef.current, {
            scrambleText: { text: "Tulia Group", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", speed: 0.6, revealDelay: 0.2 },
            duration: 1.3,
            ease: "none",
          });
        }
      });
    }

    // Columns stagger
    if (colsRef.current) {
      gsap.fromTo(Array.from(colsRef.current.children),
        { opacity: 0, y: 45 },
        {
          opacity: 1, y: 0, stagger: 0.12, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: colsRef.current, start: "top 85%" }
        }
      );
    }

    // Bottom row
    gsap.fromTo(bottomRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: bottomRef.current, start: "top 95%" }
      }
    );
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="bg-ivory border-t border-charcoal/5 pt-36 pb-14 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* DrawSVG divider top */}
        <svg className="w-full h-px mb-24" viewBox="0 0 100 1" preserveAspectRatio="none">
          <line ref={dividerRef} x1="0" y1="0.5" x2="100" y2="0.5"
            stroke="oklch(0.18 0.005 60 / 0.08)" strokeWidth="1" />
        </svg>

        <div ref={colsRef} className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-28">
          <div className="md:col-span-2">
            <span ref={logoRef} className="font-serif text-4xl italic block mb-8 text-charcoal"
              style={{ opacity: 0 }}>
              Tulia Group
            </span>
            <p className="text-charcoal/55 max-w-sm font-light leading-relaxed mb-10">
              Redefining Tanzanian hospitality through stillness, wellness, and local
              excellence — a continuous luxury journey across hotels, cafés, and lounges.
            </p>
            {/* Coordinates */}
            <div className="flex items-center gap-4 eyebrow text-charcoal/25 text-[9px]">
              <span>3°22'S · 36°41'E</span>
              <span className="w-8 h-px bg-charcoal/15" />
              <span>Arusha, Tanzania</span>
            </div>
          </div>

          <div>
            <h4 className="eyebrow mb-9 text-charcoal/60">Ecosystem</h4>
            <ul className="space-y-5 text-sm text-charcoal/60 font-light">
              {[
                { to: "/hotels/boutique", label: "Tulia Boutique Hotel & Spa" },
                { to: "/hotels/retreat", label: "Tulia Retreat & Spa" },
                { to: "/cafes", label: "Tulia Café Arusha" },
                { to: "/cafes", label: "Kiota Coffee KIA" },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to}
                    className="relative group inline-block hover:text-bronze transition-colors duration-300">
                    {l.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-bronze group-hover:w-full transition-all duration-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-9 text-charcoal/60">Experience</h4>
            <ul className="space-y-5 text-sm text-charcoal/60 font-light">
              {[
                { to: "/experiences", label: "Private Safaris" },
                { to: "/wellness", label: "Wellness Retreats" },
                { to: "/stories", label: "Tulia Stories" },
                { to: "/journey", label: "Smart Journey" },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to}
                    className="relative group inline-block hover:text-bronze transition-colors duration-300">
                    {l.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-bronze group-hover:w-full transition-all duration-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div ref={bottomRef} className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-charcoal/5 gap-5 eyebrow text-charcoal/35"
          style={{ opacity: 0 }}>
          <p>© {new Date().getFullYear()} Tulia Hospitality Group · Tanzania</p>
          <div className="flex gap-8 items-center">
            <a href="#" className="hover:text-bronze transition-colors">Privacy</a>
            <a href="#" className="hover:text-bronze transition-colors">Terms</a>
            <a href="#" className="hover:text-bronze transition-colors">Contact</a>
            <span className="text-charcoal/15">·</span>
            <span className="text-[8px] text-charcoal/20">Est. 2018</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
