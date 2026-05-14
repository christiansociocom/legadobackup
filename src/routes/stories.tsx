import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import retreatImg from "@/assets/property-retreat.jpg";
import safariImg from "@/assets/experience-safari.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import coffeeImg from "@/assets/feature-coffee.jpg";
import cafeImg from "@/assets/property-cafe.jpg";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, CustomEase, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");

export const Route = createFileRoute("/stories")({
  head: () => ({
    meta: [
      { title: "Tulia Stories — A Journal of Slow Tanzanian Luxury" },
      {
        name: "description",
        content:
          "Editorial features on Tanzanian travel, wellness, café culture, safari planning, and lifestyle.",
      },
      { property: "og:title", content: "Tulia Stories — Journal" },
      { property: "og:image", content: cafeImg },
    ],
  }),
  component: StoriesPage,
});

const stories = [
  {
    tag: "Travel Guide",
    title: "Arriving at Kilimanjaro · A Slow Manual",
    read: "8 min",
    img: coffeeImg,
    excerpt:
      "An unhurried meditation on what it means to land softly in Tanzania, beginning the moment you step off the plane.",
  },
  {
    tag: "Wellness",
    title: "What the Acacia Knows about Breath",
    read: "6 min",
    img: spaImg,
    excerpt: "Ancient wisdom encoded in bark and leaf — a practitioner's guide to botanical stillness.",
  },
  {
    tag: "Safari",
    title: "The Quiet Hour Before the Lions Wake",
    read: "11 min",
    img: safariImg,
    excerpt: "There is a moment on the Serengeti when the savannah holds its breath. We were there.",
  },
  {
    tag: "Lifestyle",
    title: "A Map of Arusha's Best Coffee Mornings",
    read: "5 min",
    img: cafeImg,
    excerpt: "Three cafés, one city, and the unhurried art of beginning the day in East Africa.",
  },
  {
    tag: "Field Notes",
    title: "Designing a Retreat Around Stillness",
    read: "9 min",
    img: retreatImg,
    excerpt: "The architects, curators, and silence behind the rooms that hold the most light.",
  },
];

function StoryCard({
  story,
  index,
  featured,
}: {
  story: (typeof stories)[0];
  index: number;
  featured?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    // Image clip reveal
    gsap.fromTo(
      imgWrapRef.current,
      { clipPath: "inset(100% 0 0 0)" },
      {
        clipPath: "inset(0% 0 0 0)",
        duration: 1.4,
        ease: "tulia-in",
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      }
    );

    // Tag scramble
    if (tagRef.current) {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 82%",
        onEnter: () => {
          gsap.to(tagRef.current, {
            scrambleText: {
              text: story.tag,
              chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              revealDelay: 0.3,
              speed: 0.8,
            },
            duration: 0.9,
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
          stagger: 0.08,
          duration: 1.0,
          ease: "tulia-in",
          delay: 0.15,
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: ref });

  // Hover parallax
  const onEnter = () => {
    gsap.to(imgRef.current, { scale: 1.07, duration: 1.6, ease: "power2.out" });
    if (lineRef.current)
      gsap.fromTo(lineRef.current, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.7, ease: "power2.out" });
  };
  const onLeave = () => {
    gsap.to(imgRef.current, { scale: 1, duration: 1.6, ease: "power2.out" });
    if (lineRef.current)
      gsap.to(lineRef.current, { drawSVG: "0%", duration: 0.4, ease: "power2.in" });
  };

  if (featured) {
    return (
      <article
        ref={ref}
        className="grid md:grid-cols-12 gap-12 mb-40 cursor-pointer group"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <div
          ref={imgWrapRef}
          className="md:col-span-7 overflow-hidden aspect-[4/3]"
          style={{ clipPath: "inset(100% 0 0 0)" }}
        >
          <img
            ref={imgRef}
            src={story.img}
            alt={story.title}
            loading="lazy"
            className="w-full h-full object-cover will-change-transform"
          />
        </div>
        <div className="md:col-span-5 flex flex-col justify-center">
          <p ref={tagRef} className="eyebrow text-bronze mb-3">
            {story.tag}
          </p>
          <p className="eyebrow text-charcoal/30 mb-8">{story.read} read</p>
          <h2
            ref={titleRef}
            className="font-serif text-4xl md:text-5xl italic leading-[1.1] mb-8"
          >
            {story.title}
          </h2>

          {/* DrawSVG rule */}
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

          <p className="text-charcoal/60 font-light leading-relaxed mb-10">{story.excerpt}</p>
          <span className="eyebrow text-bronze group-hover:translate-x-2 inline-block transition-transform duration-500">
            Read story →
          </span>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={ref}
      className="group cursor-pointer"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div
        ref={imgWrapRef}
        className="overflow-hidden aspect-[4/3] mb-8"
        style={{ clipPath: "inset(100% 0 0 0)" }}
      >
        <img
          ref={imgRef}
          src={story.img}
          alt={story.title}
          loading="lazy"
          className="w-full h-full object-cover will-change-transform"
        />
      </div>
      <p ref={tagRef} className="eyebrow text-bronze mb-3">
        {story.tag}
      </p>
      <p className="eyebrow text-charcoal/30 mb-5">{story.read} read</p>
      <h3
        ref={titleRef}
        className="font-serif text-2xl italic group-hover:text-bronze transition-colors duration-500"
      >
        {story.title}
      </h3>
      <svg className="w-12 mt-4" viewBox="0 0 48 1">
        <line
          ref={lineRef}
          x1="0"
          y1="0.5"
          x2="48"
          y2="0.5"
          stroke="oklch(0.58 0.06 75)"
          strokeWidth="0.8"
        />
      </svg>
    </article>
  );
}

function JournalHero() {
  const heroRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Parallax on scroll
    gsap.to(bgRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.5 },
    });

    // Eyebrow scramble
    if (eyebrowRef.current) {
      gsap.to(eyebrowRef.current, {
        scrambleText: {
          text: "Stories · Journal",
          chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ·",
          speed: 0.7,
        },
        duration: 1.2,
        delay: 0.3,
      });
    }

    // H1 SplitText
    if (h1Ref.current) {
      const split = SplitText.create(h1Ref.current, {
        type: "lines",
        linesClass: "overflow-hidden block",
      });
      gsap.fromTo(
        split.lines,
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.1, duration: 1.2, ease: "tulia-in", delay: 0.5 }
      );
      return () => split.revert();
    }
  }, { scope: heroRef });

  return (
    <section
      ref={heroRef}
      className="relative h-[70vh] min-h-[520px] overflow-hidden flex items-end"
    >
      <div ref={bgRef} className="absolute inset-0 scale-110">
        <img
          src={cafeImg}
          alt="The Tulia Journal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/55" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 text-ivory">
        <p ref={eyebrowRef} className="eyebrow text-ivory/50 mb-6 opacity-0">
          Stories · Journal
        </p>
        <h1 ref={h1Ref} className="font-serif text-5xl md:text-7xl italic max-w-2xl">
          The Tulia field notebook.
        </h1>
      </div>
    </section>
  );
}

function StoriesPage() {
  const [feature, ...rest] = stories;
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = Array.from(gridRef.current?.querySelectorAll(".story-card-wrap") ?? []);
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 1.0,
        ease: "tulia-in",
        scrollTrigger: { trigger: gridRef.current, start: "top 78%" },
      }
    );
  }, { scope: gridRef });

  return (
    <PageShell>
      <JournalHero />

      <section className="py-32 px-6 max-w-7xl mx-auto">
        {/* Feature story */}
        <StoryCard story={feature} index={0} featured />

        {/* Section divider with DrawSVG */}
        <SectionDivider />

        {/* Grid of remaining stories */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-2 gap-x-14 gap-y-24 pt-24"
        >
          {rest.map((s, i) => (
            <div key={s.title} className="story-card-wrap" style={{ opacity: 0 }}>
              <StoryCard story={s} index={i + 1} />
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter strip */}
      <NewsletterStrip />
    </PageShell>
  );
}

function SectionDivider() {
  const ref = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 1.8,
          ease: "power2.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        }
      );
    }
  }, { scope: ref });

  return (
    <svg ref={ref} className="w-full h-px mb-2" viewBox="0 0 1200 1" preserveAspectRatio="none">
      <line ref={lineRef} x1="0" y1="0.5" x2="1200" y2="0.5"
        stroke="oklch(0.36 0.025 120 / 0.12)" strokeWidth="1" />
    </svg>
  );
}

function NewsletterStrip() {
  const ref = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (headRef.current) {
      const split = SplitText.create(headRef.current, {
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
          duration: 1.0,
          ease: "tulia-in",
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="py-32 px-6 bg-charcoal text-ivory"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="eyebrow text-bronze mb-8">The Quiet Dispatch</p>
        <h2 ref={headRef} className="font-serif text-4xl md:text-5xl italic mb-12">
          Receive one story<br />each slow month.
        </h2>
        <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 bg-ivory/5 border border-ivory/15 px-6 py-4 eyebrow text-ivory/70 placeholder-ivory/25 focus:outline-none focus:border-bronze transition-colors"
          />
          <button className="bg-bronze text-ivory px-10 py-4 eyebrow hover:bg-olive transition-colors duration-500">
            Subscribe
          </button>
        </div>
        <p className="eyebrow text-ivory/25 mt-6 text-xs">One dispatch per month. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
