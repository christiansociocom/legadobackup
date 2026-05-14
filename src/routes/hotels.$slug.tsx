import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useRef } from "react";
import { PageShell } from "@/components/site/PageShell";
import { BookingBar } from "@/components/site/BookingBar";
import { ContinueJourney } from "@/components/site/ContinueJourney";
import retreatImg from "@/assets/property-retreat.jpg";
import boutiqueImg from "@/assets/property-boutique.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import cafeImg from "@/assets/property-cafe.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, CustomEase, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");

// ── Room photos via Unsplash ─────────────────────────────────────────────────
const RETREAT_ROOMS = [
  {
    name: "Acacia Suite",
    size: "65 m²",
    price: "from $620",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    alt: "Acacia Suite — king bed with private terrace and savannah view",
    feature: "Private terrace · savannah view",
  },
  {
    name: "Garden Pavilion",
    size: "85 m²",
    price: "from $840",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    alt: "Garden Pavilion — open-plan suite with private plunge pool",
    feature: "Plunge pool · garden access",
  },
  {
    name: "Olokai Villa",
    size: "140 m²",
    price: "from $1,420",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    alt: "Olokai Villa — panoramic villa suite with infinity pool",
    feature: "Infinity pool · panoramic Rift views",
  },
];

const BOUTIQUE_ROOMS = [
  {
    name: "Courtyard Room",
    size: "32 m²",
    price: "from $260",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    alt: "Courtyard Room — elegant double room opening onto the olive courtyard",
    feature: "Olive courtyard · stone-arch windows",
  },
  {
    name: "Olive Suite",
    size: "48 m²",
    price: "from $420",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    alt: "Olive Suite — junior suite with lounge area and stone-arch window",
    feature: "Lounge area · handwoven textiles",
  },
  {
    name: "Garden Suite",
    size: "62 m²",
    price: "from $560",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    alt: "Garden Suite — spacious suite with private garden terrace",
    feature: "Private garden terrace · daybed",
  },
];

const hotels = {
  retreat: {
    name: "Tulia Retreat & Spa",
    location: "Outskirts of Arusha",
    image: retreatImg,
    intro:
      "A pastoral hideaway designed around the rhythm of the savannah — suites with private terraces, plunge pools, and an open-air spa.",
    rooms: RETREAT_ROOMS,
    rituals: [
      "Sunrise yoga on the savannah deck",
      "Ancestral botanical bath",
      "Sound-bath under the acacia",
      "Coffee-bean body polish",
    ],
    awards: ["Best Wellness Hotel · East Africa 2024", "Condé Nast Johansens Recommended"],
  },
  boutique: {
    name: "Tulia Boutique Hotel & Spa",
    location: "Arusha Town",
    image: boutiqueImg,
    intro:
      "An urban refuge of olive trees and stone arches in the heart of Arusha — close to the city, far from its noise.",
    rooms: BOUTIQUE_ROOMS,
    rituals: [
      "Coffee-cupping at dawn",
      "Hammam ritual",
      "Spice-garden tour",
      "Courtyard meditation",
    ],
    awards: ["Best Boutique Hotel · Tanzania 2024", "Green Key Certified"],
  },
};

export const Route = createFileRoute("/hotels/$slug")({
  loader: ({ params }) => {
    const hotel = hotels[params.slug as keyof typeof hotels];
    if (!hotel) throw notFound();
    return { hotel };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.hotel.name} — Tulia Group` },
          { name: "description", content: loaderData.hotel.intro },
          { property: "og:title", content: loaderData.hotel.name },
          { property: "og:description", content: loaderData.hotel.intro },
          { property: "og:image", content: loaderData.hotel.image },
        ]
      : [],
  }),
  component: HotelDetailPage,
  notFoundComponent: () => (
    <PageShell>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="eyebrow text-bronze mb-4">Not found</p>
          <h1 className="font-serif text-4xl italic mb-6">
            This sanctuary cannot be found
          </h1>
          <Link to="/hotels" className="eyebrow border-b border-bronze pb-1">
            Return to the collection
          </Link>
        </div>
      </div>
    </PageShell>
  ),
  errorComponent: ({ error }) => (
    <PageShell>
      <div className="min-h-[60vh] flex items-center justify-center text-center">
        <div>
          <p className="eyebrow text-bronze mb-4">Something stilled too long</p>
          <h1 className="font-serif text-3xl italic mb-4">{error.message}</h1>
          <Link to="/hotels" className="eyebrow border-b border-bronze">
            Back to hotels
          </Link>
        </div>
      </div>
    </PageShell>
  ),
});

function RoomCard({
  room,
  index,
}: {
  room: (typeof RETREAT_ROOMS)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      imgWrapRef.current,
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.3,
        ease: "tulia-in",
        scrollTrigger: { trigger: ref.current, start: "top 82%", delay: index * 0.1 },
      }
    );

    if (nameRef.current) {
      const split = SplitText.create(nameRef.current, {
        type: "lines",
        linesClass: "overflow-hidden block",
      });
      gsap.fromTo(
        split.lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.07,
          duration: 0.8,
          ease: "tulia-in",
          delay: 0.2,
          scrollTrigger: { trigger: ref.current, start: "top 82%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: ref });

  const onEnter = () => {
    gsap.to(imgRef.current, { scale: 1.06, duration: 1.5, ease: "power2.out" });
    if (lineRef.current)
      gsap.fromTo(lineRef.current, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6, ease: "power2.out" });
  };
  const onLeave = () => {
    gsap.to(imgRef.current, { scale: 1, duration: 1.5, ease: "power2.out" });
    if (lineRef.current)
      gsap.to(lineRef.current, { drawSVG: "0%", duration: 0.35, ease: "power2.in" });
  };

  return (
    <div
      ref={ref}
      className="bg-ivory border border-charcoal/5 group overflow-hidden cursor-pointer"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div
        ref={imgWrapRef}
        className="overflow-hidden aspect-[4/3]"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <img
          ref={imgRef}
          src={room.image}
          alt={room.alt}
          loading="lazy"
          className="w-full h-full object-cover will-change-transform"
        />
      </div>
      <div className="p-8">
        <h3 ref={nameRef} className="font-serif text-2xl italic mb-2">{room.name}</h3>

        <svg className="w-10 mb-4" viewBox="0 0 40 1">
          <line ref={lineRef} x1="0" y1="0.5" x2="40" y2="0.5"
            stroke="oklch(0.58 0.06 75)" strokeWidth="0.8" />
        </svg>

        <p className="eyebrow text-charcoal/40 mb-2">{room.size}</p>
        <p className="eyebrow text-olive mb-6 text-[10px]">{room.feature}</p>
        <p className="font-light text-charcoal/65 mb-8">{room.price} per night</p>
        <button className="eyebrow border-b border-bronze pb-1 text-charcoal hover:text-bronze transition-colors duration-300">
          Reserve this room
        </button>
      </div>
    </div>
  );
}

function HeroSection({ hotel }: { hotel: (typeof hotels)["retreat"] }) {
  const ref = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    // Parallax
    gsap.to(bgRef.current, {
      yPercent: 18,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // Eyebrow scramble
    if (eyebrowRef.current) {
      gsap.to(eyebrowRef.current, {
        scrambleText: {
          text: hotel.location,
          chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ·",
          speed: 0.7,
        },
        duration: 1.0,
        delay: 0.4,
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
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.08, duration: 1.2, ease: "tulia-in", delay: 0.5 }
      );
      return () => split.revert();
    }
  }, { scope: ref });

  return (
    <header
      ref={ref}
      className="relative h-[88vh] min-h-[640px] flex items-end overflow-hidden"
    >
      <img
        ref={bgRef}
        src={hotel.image}
        alt={hotel.name}
        className="absolute inset-0 w-full h-full object-cover scale-110"
        style={{ willChange: "transform" }}
      />
      <div className="absolute inset-0 veil-bottom opacity-85" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 text-ivory w-full">
        <p ref={eyebrowRef} className="eyebrow text-ivory/50 mb-5 opacity-0">
          {hotel.location}
        </p>
        <h1 ref={h1Ref} className="font-serif text-5xl md:text-7xl italic max-w-3xl">
          {hotel.name}
        </h1>

        {/* Awards */}
        <div className="flex flex-wrap gap-4 mt-8">
          {hotel.awards.map((a) => (
            <span key={a} className="eyebrow text-ivory/35 border border-ivory/12 px-4 py-2 text-[10px]">
              {a}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}

function HotelDetailPage() {
  const { hotel } = Route.useLoaderData();
  const aboutRef = useRef<HTMLElement>(null);
  const ritualsRef = useRef<HTMLUListElement>(null);
  const roomsRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // About columns entrance
    const cols = Array.from(aboutRef.current?.querySelectorAll(".about-col") ?? []);
    gsap.fromTo(
      cols,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.0,
        ease: "tulia-in",
        scrollTrigger: { trigger: aboutRef.current, start: "top 78%" },
      }
    );
  }, { scope: aboutRef });

  useGSAP(() => {
    const items = Array.from(ritualsRef.current?.querySelectorAll("li") ?? []);
    gsap.fromTo(
      items,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "tulia-in",
        scrollTrigger: { trigger: ritualsRef.current, start: "top 80%" },
      }
    );
  }, { scope: ritualsRef });

  useGSAP(() => {
    const cards = Array.from(roomsRef.current?.querySelectorAll(".bg-ivory") ?? []);
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 1.0,
        ease: "tulia-in",
        scrollTrigger: { trigger: roomsRef.current, start: "top 78%" },
      }
    );
  }, { scope: roomsRef });

  return (
    <PageShell>
      <HeroSection hotel={hotel} />

      {/* Booking bar */}
      <section className="px-6 max-w-5xl mx-auto -mt-8 relative z-20">
        <BookingBar />
      </section>

      {/* About the property */}
      <section ref={aboutRef} className="py-32 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
        <div className="about-col opacity-0">
          <p className="eyebrow text-bronze mb-6">The Sanctuary</p>
          <h2 className="font-serif text-4xl italic mb-8">A pause, made architectural.</h2>
          <p className="text-charcoal/65 font-light leading-relaxed text-base">{hotel.intro}</p>
        </div>
        <div className="about-col opacity-0">
          <p className="eyebrow text-bronze mb-6">Daily Rituals</p>
          <ul ref={ritualsRef} className="space-y-5">
            {hotel.rituals.map((r, i) => (
              <li key={r} className="flex items-start gap-4 border-b border-charcoal/8 pb-5 opacity-0">
                <span className="font-serif italic text-bronze text-lg mt-0.5">—</span>
                <span className="font-light text-charcoal/75">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Rooms */}
      <section ref={roomsRef} className="py-24 px-6 bg-sand/30">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow text-bronze mb-5">Suites & Pavilions</p>
          <h2 className="font-serif text-4xl italic mb-16 max-w-2xl">
            Rooms that hold the silence.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {hotel.rooms.map((r, i) => (
              <RoomCard key={r.name} room={r} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ContinueJourney
        items={[
          {
            eyebrow: "Wellness",
            title: "Add a Spa Program",
            copy: "Pair your stay with a curated three-day ritual.",
            href: "/wellness",
            image: spaImg,
          },
          {
            eyebrow: "Café",
            title: "Pre-Departure Pause",
            copy: "Reserve a tasting at Kiota before takeoff.",
            href: "/cafes",
            image: cafeImg,
          },
        ]}
      />
    </PageShell>
  );
}
