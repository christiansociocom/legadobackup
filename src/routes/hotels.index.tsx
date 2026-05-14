import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { ContinueJourney } from "@/components/site/ContinueJourney";
import retreatImg from "@/assets/property-retreat.jpg";
import boutiqueImg from "@/assets/property-boutique.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import safariImg from "@/assets/experience-safari.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, CustomEase, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");

export const Route = createFileRoute("/hotels/")({
  head: () => ({
    meta: [
      { title: "Tulia Hotels — Boutique Stays & Retreat in Tanzania" },
      {
        name: "description",
        content:
          "Two sanctuaries in Arusha — Tulia Retreat & Spa and Tulia Boutique Hotel & Spa.",
      },
      { property: "og:image", content: retreatImg },
    ],
  }),
  component: HotelsPage,
});

const hotels = [
  {
    slug: "retreat",
    name: "Tulia Retreat & Spa",
    location: "Outskirts of Arusha · Tanzania",
    img: retreatImg,
    intro:
      "A pastoral hideaway of suites overlooking acacia plains, with rituals of bathing, breath, and African botanicals.",
    rating: "9.8",
    badges: ["Wellness", "Spa", "Suites"],
    number: "01",
    tagline: "Where the land does the healing.",
  },
  {
    slug: "boutique",
    name: "Tulia Boutique Hotel & Spa",
    location: "Arusha Town",
    img: boutiqueImg,
    intro:
      "An intimate urban refuge built around a courtyard of olive trees, stone arches, and slow afternoons.",
    rating: "9.6",
    badges: ["Boutique", "City", "Spa"],
    number: "02",
    tagline: "Urban stillness, refined.",
  },
];

function HotelArticle({
  hotel,
  index,
}: {
  hotel: (typeof hotels)[0];
  index: number;
}) {
  const articleRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const [hovered, setHovered] = useState(false);

  useGSAP(() => {
    // Clip-path reveal — alternating direction
    const clipStart =
      index % 2 === 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";
    const clipEnd = "inset(0 0% 0 0)";

    gsap.fromTo(
      imgWrapRef.current,
      { clipPath: clipStart },
      {
        clipPath: clipEnd,
        duration: 1.6,
        ease: "tulia-in",
        scrollTrigger: { trigger: articleRef.current, start: "top 76%" },
      }
    );

    // Eyebrow scramble
    if (eyebrowRef.current) {
      ScrollTrigger.create({
        trigger: textRef.current,
        start: "top 80%",
        onEnter: () => {
          gsap.to(eyebrowRef.current!, {
            scrambleText: {
              text: hotel.location,
              chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ·",
              speed: 0.8,
            },
            duration: 0.9,
          });
        },
        once: true,
      });
    }

    // Title SplitText
    const titleEl = textRef.current?.querySelector("h2");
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
          stagger: 0.08,
          duration: 1.0,
          ease: "tulia-in",
          scrollTrigger: { trigger: textRef.current, start: "top 78%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: articleRef });

  useGSAP(() => {
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 1.3,
          ease: "power2.inOut",
          scrollTrigger: { trigger: lineRef.current, start: "top 82%" },
        }
      );
    }
  }, { scope: articleRef });

  const onEnter = () => {
    setHovered(true);
    gsap.to(imgRef.current, { scale: 1.07, duration: 1.5, ease: "power2.out" });
    gsap.to(taglineRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
  };
  const onLeave = () => {
    setHovered(false);
    gsap.to(imgRef.current, { scale: 1, duration: 1.5, ease: "power2.out" });
    gsap.to(taglineRef.current, { opacity: 0, y: 8, duration: 0.4 });
  };

  return (
    <article
      ref={articleRef}
      className={`grid md:grid-cols-2 gap-20 items-center ${
        index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
      }`}
    >
      {/* Image */}
      <div
        ref={imgWrapRef}
        className="overflow-hidden aspect-[4/5] relative"
        style={{ clipPath: index % 2 === 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <img
          ref={imgRef}
          src={hotel.img}
          alt={hotel.name}
          loading="lazy"
          className="w-full h-full object-cover will-change-transform"
        />
        {/* Number overlay */}
        <div className="absolute top-6 left-6">
          <span className="font-serif italic text-ivory/12 text-8xl select-none">
            {hotel.number}
          </span>
        </div>
        {/* Hover overlay tagline */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-charcoal/70 to-transparent pointer-events-none">
          <p
            ref={taglineRef}
            className="font-serif italic text-ivory/80 text-xl opacity-0 translate-y-2"
          >
            {hotel.tagline}
          </p>
        </div>
      </div>

      {/* Text */}
      <div ref={textRef}>
        <p ref={eyebrowRef} className="eyebrow text-bronze mb-5 opacity-0">
          {hotel.location}
        </p>
        <h2 className="font-serif text-4xl md:text-5xl italic mb-8">{hotel.name}</h2>

        {/* DrawSVG line */}
        <svg className="w-16 mb-8" viewBox="0 0 64 1">
          <line
            ref={lineRef}
            x1="0"
            y1="0.5"
            x2="64"
            y2="0.5"
            stroke="oklch(0.58 0.06 75)"
            strokeWidth="1"
          />
        </svg>

        <p className="text-charcoal/65 font-light leading-relaxed mb-10 max-w-md text-base">
          {hotel.intro}
        </p>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-10">
          {hotel.badges.map((b) => (
            <span
              key={b}
              className="eyebrow text-olive bg-olive/8 px-4 py-2 border border-olive/15"
            >
              {b}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-8">
          <Link
            to="/hotels/$slug"
            params={{ slug: hotel.slug }}
            className="relative overflow-hidden bg-olive text-ivory px-10 py-4 eyebrow group"
          >
            <span className="relative z-10">Discover</span>
            <span className="absolute inset-0 bg-charcoal translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)]" />
          </Link>
          <span className="eyebrow text-charcoal/35">
            Guest Score · <span className="text-olive">{hotel.rating}</span>
          </span>
        </div>
      </div>
    </article>
  );
}

function HotelsPage() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Stagger the two hotel articles on mount
    const articles = Array.from(sectionRef.current?.querySelectorAll("article") ?? []);
    gsap.fromTo(
      articles,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1.0,
        ease: "tulia-in",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
      }
    );
  }, { scope: sectionRef });

  return (
    <PageShell>
      <PageHero
        eyebrow="The Hotels Collection"
        title="Two sanctuaries. One quiet promise."
        intro="Each Tulia property is built as a pause — a place to set down the world and meet it again, gently."
        image={retreatImg}
      />

      <section ref={sectionRef} className="py-36 px-6 max-w-7xl mx-auto space-y-48">
        {hotels.map((h, i) => (
          <HotelArticle key={h.slug} hotel={h} index={i} />
        ))}
      </section>

      {/* Promise strip */}
      <PromiseStrip />

      <ContinueJourney
        items={[
          {
            eyebrow: "Wellness",
            title: "Botanical Spa Rituals",
            copy: "Pair your stay with a curated wellness program.",
            href: "/wellness",
            image: spaImg,
          },
          {
            eyebrow: "Experience",
            title: "Private Safari",
            copy: "Extend your retreat with a Serengeti expedition.",
            href: "/experiences",
            image: safariImg,
          },
        ]}
      />
    </PageShell>
  );
}

function PromiseStrip() {
  const ref = useRef<HTMLElement>(null);

  const promises = [
    { number: "97%", label: "Return guests" },
    { number: "2", label: "Properties, zero compromise" },
    { number: "∞", label: "Mornings of silence" },
  ];

  useGSAP(() => {
    const items = Array.from(ref.current?.querySelectorAll(".promise-item") ?? []);
    gsap.fromTo(
      items,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.14,
        duration: 0.9,
        ease: "tulia-in",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      }
    );
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="py-28 px-6 bg-sand/40 border-y border-charcoal/6"
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12 text-center">
        {promises.map((p) => (
          <div key={p.label} className="promise-item opacity-0">
            <p className="font-serif italic text-6xl md:text-7xl text-charcoal/10 mb-3">
              {p.number}
            </p>
            <p className="eyebrow text-charcoal/50">{p.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
