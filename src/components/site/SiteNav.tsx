import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(SplitText, ScrambleTextPlugin, DrawSVGPlugin);

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "nl", label: "Nederlands" },
  { code: "ar", label: "العربية" },
  { code: "de", label: "Deutsch" },
  { code: "zh-CN", label: "中文" },
] as const;

function translatePage(langCode: string) {
  const select = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
  if (select) {
    select.value = langCode;
    select.dispatchEvent(new Event("change"));
  } else {
    window.open(`https://translate.google.com/translate?sl=en&tl=${langCode}&u=${encodeURIComponent(window.location.href)}`, "_blank");
  }
}

function GoogleTranslateWidget() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("en");
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!document.getElementById("google-translate-script")) {
      (window as any).googleTranslateElementInit = function () {
        new (window as any).google.translate.TranslateElement(
          { pageLanguage: "en", includedLanguages: "en,es,nl,ar,de,zh-CN", autoDisplay: false },
          "google_translate_element"
        );
      };
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!dropRef.current || !open) return;
    const items = Array.from(dropRef.current.children);
    gsap.fromTo(dropRef.current,
      { opacity: 0, y: -10, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "power2.out" }
    );
    gsap.fromTo(items,
      { opacity: 0, x: -8 },
      { opacity: 1, x: 0, stagger: 0.04, duration: 0.22, ease: "power2.out", delay: 0.06 }
    );
  }, [open]);

  return (
    <div className="relative">
      <div id="google_translate_element" className="hidden" />
      <button onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 eyebrow text-charcoal/55 hover:text-bronze transition-colors px-2 py-1"
        aria-label="Change language">
        <Globe className="size-3.5" />
        <span className="hidden sm:inline">{LANGUAGES.find(l => l.code === active)?.label ?? "EN"}</span>
      </button>
      {open && (
        <div ref={dropRef} className="absolute right-0 top-full mt-2 bg-ivory border border-charcoal/8 shadow-editorial z-50 min-w-[148px]"
          style={{ opacity: 0 }}>
          {LANGUAGES.map(lang => (
            <button key={lang.code}
              onClick={() => { setActive(lang.code); translatePage(lang.code); setOpen(false); }}
              className={`w-full text-left px-4 py-3 eyebrow text-xs hover:bg-sand/60 hover:text-bronze transition-colors ${active === lang.code ? "text-bronze bg-sand/25" : "text-charcoal/65"}`}>
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const navLinks = [
  { to: "/hotels", label: "Hotels" },
  { to: "/cafes", label: "Cafés" },
  { to: "/experiences", label: "Experiences" },
  { to: "/wellness", label: "Wellness" },
  { to: "/stories", label: "Stories" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    // Nav entrance
    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(logoRef.current,
      { opacity: 0, x: -24, filter: "blur(4px)" },
      { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.9, ease: "power3.out" }
    )
    .fromTo(linksRef.current?.children ? Array.from(linksRef.current.children) : [],
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.65, stagger: 0.06, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(actionsRef.current,
      { opacity: 0, x: 24, filter: "blur(4px)" },
      { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.7, ease: "power2.out" },
      "-=0.5"
    );
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current) return;
    if (mobileOpen) {
      gsap.fromTo(mobileMenuRef.current,
        { opacity: 0, y: -24, clipPath: "inset(0 0 100% 0)" },
        { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.5, ease: "power3.out" }
      );
      gsap.fromTo(mobileMenuRef.current.querySelectorAll("a, button"),
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, stagger: 0.06, duration: 0.4, ease: "power2.out", delay: 0.15 }
      );
    }
  }, [mobileOpen]);

  return (
    <>
      <nav ref={navRef}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-ivory/92 backdrop-blur-xl border-b border-charcoal/6 shadow-[0_4px_48px_rgba(0,0,0,0.07)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link ref={logoRef} to="/"
            className="font-serif text-2xl tracking-[0.2em] uppercase text-charcoal hover:text-bronze transition-colors duration-400"
            style={{ opacity: 0 }}>
            Tulia
          </Link>

          <div ref={linksRef} className="hidden lg:flex items-center gap-9 eyebrow text-charcoal/65">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to}
                className="relative hover:text-bronze transition-colors duration-300 group py-1 overflow-hidden"
                activeProps={{ className: "text-bronze" }}>
                {l.label}
                {/* Animated underline */}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-bronze group-hover:w-full transition-all duration-400" />
                {/* Hover ripple */}
                <span className="absolute inset-0 bg-bronze/5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </Link>
            ))}
          </div>

          <div ref={actionsRef} className="flex items-center gap-4" style={{ opacity: 0 }}>
            <GoogleTranslateWidget />
            <Link to="/journey"
              className="relative overflow-hidden bg-olive text-ivory px-7 py-3 eyebrow group">
              <span className="relative z-10">Reserve</span>
              <span className="absolute inset-0 bg-charcoal translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)]" />
            </Link>
            <button
              className="lg:hidden p-2 text-charcoal hover:text-bronze transition-colors"
              onClick={() => setMobileOpen(v => !v)}>
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div ref={mobileMenuRef}
            className="lg:hidden bg-ivory/96 backdrop-blur-xl border-t border-charcoal/5 overflow-hidden"
            style={{ opacity: 0 }}>
            <div className="px-6 py-10 space-y-7">
              {navLinks.map((l, i) => (
                <Link key={l.to} to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between font-serif text-2xl italic text-charcoal hover:text-bronze transition-colors group">
                  {l.label}
                  <span className="eyebrow text-charcoal/20 text-[9px] group-hover:text-bronze transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              ))}
              <div className="pt-4 border-t border-charcoal/8">
                <Link to="/journey" onClick={() => setMobileOpen(false)}
                  className="block bg-olive text-ivory px-6 py-4 eyebrow text-center hover:bg-charcoal transition-colors">
                  Reserve Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      <ScrollProgress progressLineRef={progressLineRef} />
    </>
  );
}

function ScrollProgress({ progressLineRef }: { progressLineRef: React.RefObject<SVGLineElement | null> }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (scrolled / total) * 100 : 0;
      if (barRef.current) barRef.current.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[1.5px] bg-transparent pointer-events-none">
      <div ref={barRef} className="h-full bg-gradient-to-r from-bronze via-bronze/80 to-bronze/50 transition-none" style={{ width: "0%" }} />
    </div>
  );
}
