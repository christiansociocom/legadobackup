# Run this from: C:\Users\LENOVO\tulia-tanzania-dream
# Usage: .\deploy.ps1

$root = "C:\Users\LENOVO\tulia-tanzania-dream"

# ── 1. hotels.$slug.tsx ────────────────────────────────────────────────────────
$hotelsSlug = @'
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { BookingBar } from "@/components/site/BookingBar";
import { ContinueJourney } from "@/components/site/ContinueJourney";
import retreatImg from "@/assets/property-retreat.jpg";
import boutiqueImg from "@/assets/property-boutique.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import cafeImg from "@/assets/property-cafe.jpg";

const RETREAT_ROOMS = [
  {
    name: "Acacia Suite",
    size: "65 m²",
    price: "from $620",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    alt: "Acacia Suite — king bed with private terrace and savannah view",
  },
  {
    name: "Garden Pavilion",
    size: "85 m²",
    price: "from $840",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    alt: "Garden Pavilion — open-plan suite with private plunge pool",
  },
  {
    name: "Olokai Villa",
    size: "140 m²",
    price: "from $1,420",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    alt: "Olokai Villa — panoramic villa suite with infinity pool",
  },
];

const BOUTIQUE_ROOMS = [
  {
    name: "Courtyard Room",
    size: "32 m²",
    price: "from $260",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    alt: "Courtyard Room — elegant double room opening onto the olive courtyard",
  },
  {
    name: "Olive Suite",
    size: "48 m²",
    price: "from $420",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    alt: "Olive Suite — junior suite with lounge area and stone-arch window",
  },
  {
    name: "Garden Suite",
    size: "62 m²",
    price: "from $560",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    alt: "Garden Suite — spacious suite with private garden terrace",
  },
];

const hotels = {
  retreat: {
    name: "Tulia Retreat & Spa",
    location: "Outskirts of Arusha",
    image: retreatImg,
    intro: "A pastoral hideaway designed around the rhythm of the savannah — suites with private terraces, plunge pools, and an open-air spa.",
    rooms: RETREAT_ROOMS,
    rituals: ["Sunrise yoga on the deck", "Ancestral botanical bath", "Sound-bath under acacia"],
  },
  boutique: {
    name: "Tulia Boutique Hotel & Spa",
    location: "Arusha Town",
    image: boutiqueImg,
    intro: "An urban refuge of olive trees and stone arches in the heart of Arusha — close to the city, far from its noise.",
    rooms: BOUTIQUE_ROOMS,
    rituals: ["Coffee-cupping at dawn", "Hammam ritual", "Spice-garden tour"],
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
          <h1 className="font-serif text-4xl italic mb-6">This sanctuary cannot be found</h1>
          <Link to="/hotels" className="eyebrow border-b border-bronze pb-1">Return to the collection</Link>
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
          <Link to="/hotels" className="eyebrow border-b border-bronze">Back to hotels</Link>
        </div>
      </div>
    </PageShell>
  ),
});

function RoomCard({ room }: { room: { name: string; size: string; price: string; image: string; alt: string } }) {
  return (
    <div className="bg-ivory border border-charcoal/5 group overflow-hidden">
      <div className="overflow-hidden aspect-[4/3]">
        <img
          src={room.image}
          alt={room.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.05]"
        />
      </div>
      <div className="p-8">
        <h3 className="font-serif text-2xl italic mb-2">{room.name}</h3>
        <p className="eyebrow text-charcoal/50 mb-6">{room.size}</p>
        <p className="font-light text-charcoal/70 mb-8">{room.price} per night</p>
        <button className="eyebrow border-b border-bronze pb-1 hover:text-bronze transition-colors">Reserve</button>
      </div>
    </div>
  );
}

function HotelDetailPage() {
  const { hotel } = Route.useLoaderData();
  return (
    <PageShell>
      <header className="relative h-[80vh] min-h-[600px] flex items-end overflow-hidden">
        <img src={hotel.image} alt={hotel.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 veil-bottom opacity-90" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 text-ivory">
          <p className="eyebrow text-ivory/80 mb-4">{hotel.location}</p>
          <h1 className="font-serif text-5xl md:text-7xl italic max-w-3xl">{hotel.name}</h1>
        </div>
      </header>

      <section className="px-6 max-w-5xl mx-auto -mt-10 relative z-20">
        <BookingBar />
      </section>

      <section className="py-32 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <p className="eyebrow text-bronze mb-6">The Sanctuary</p>
          <h2 className="font-serif text-4xl italic mb-8">A pause, made architectural.</h2>
          <p className="text-charcoal/70 font-light leading-relaxed text-lg">{hotel.intro}</p>
        </div>
        <div>
          <p className="eyebrow text-bronze mb-6">Daily Rituals</p>
          <ul className="space-y-4">
            {hotel.rituals.map((r) => (
              <li key={r} className="flex items-start gap-4 border-b border-charcoal/10 pb-4">
                <span className="font-serif italic text-bronze">—</span>
                <span className="font-light">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 px-6 bg-sand/40">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow text-bronze mb-6">Suites & Pavilions</p>
          <h2 className="font-serif text-4xl italic mb-16 max-w-2xl">Rooms that hold the silence.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {hotel.rooms.map((r) => (
              <RoomCard key={r.name} room={r} />
            ))}
          </div>
        </div>
      </section>

      <ContinueJourney
        items={[
          { eyebrow: "Wellness", title: "Add a Spa Program", copy: "Pair your stay with a curated three-day ritual.", href: "/wellness", image: spaImg },
          { eyebrow: "Café", title: "Pre-Departure Pause", copy: "Reserve a tasting at Kiota before takeoff.", href: "/cafes", image: cafeImg },
        ]}
      />
    </PageShell>
  );
}
'@

# ── 2. SiteNav.tsx ─────────────────────────────────────────────────────────────
$siteNav = @'
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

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
    const url = `https://translate.google.com/translate?sl=en&tl=${langCode}&u=${encodeURIComponent(window.location.href)}`;
    window.open(url, "_blank");
  }
}

function GoogleTranslateWidget() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("en");

  useEffect(() => {
    if (!document.getElementById("google-translate-script")) {
      (window as any).googleTranslateElementInit = function () {
        new (window as any).google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,es,nl,ar,de,zh-CN",
            layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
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

  const handleLanguage = (code: string) => {
    setActive(code);
    translatePage(code);
    setOpen(false);
  };

  const currentLabel = LANGUAGES.find((l) => l.code === active)?.label ?? "EN";

  return (
    <div className="relative">
      <div id="google_translate_element" className="hidden" />
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 eyebrow text-charcoal/60 hover:text-bronze transition-colors px-2 py-1"
        aria-label="Change language"
      >
        <Globe className="size-3.5" />
        <span className="hidden sm:inline">{currentLabel}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 bg-ivory border border-charcoal/10 shadow-editorial z-50 min-w-[140px]">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguage(lang.code)}
              className={`w-full text-left px-4 py-2.5 eyebrow text-xs hover:bg-sand/60 hover:text-bronze transition-colors ${
                active === lang.code ? "text-bronze bg-sand/30" : "text-charcoal/70"
              }`}
            >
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ivory/85 backdrop-blur-md border-b border-charcoal/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl tracking-[0.15em] uppercase text-charcoal">
          Tulia
        </Link>
        <div className="hidden lg:flex items-center gap-8 eyebrow text-charcoal/70">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-bronze transition-colors" activeProps={{ className: "text-bronze" }}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <GoogleTranslateWidget />
          <Link to="/journey" className="bg-olive text-ivory px-6 py-3 eyebrow hover:bg-charcoal transition-colors">
            Reserve
          </Link>
        </div>
      </div>
    </nav>
  );
}
'@

# ── 3. index.tsx ───────────────────────────────────────────────────────────────
$indexTsx = @'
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tulia Group — Luxury Rooted in Stillness · Tanzania" },
      { name: "description", content: "A unified luxury hospitality ecosystem across Tanzania — boutique hotels, retreat & spa, cafés, and Kiota airport lounges." },
      { property: "og:title", content: "Tulia Group — Your Sanctuary Across Tanzania" },
      { property: "og:description", content: "Hotels, cafés, and airport lounges woven into one continuous luxury journey." },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const intents = [
  { id: "wellness", label: "Wellness" },
  { id: "honeymoon", label: "Honeymoon" },
  { id: "business", label: "Business" },
  { id: "transit", label: "Transit" },
  { id: "cultural", label: "Cultural" },
];

const properties = [
  { img: retreatImg, eyebrow: "Sanctuary · Arusha", name: "Tulia Retreat & Spa", copy: "A pastoral hideaway where wellness rituals meet the cadence of African dawns.", href: "/hotels/retreat" },
  { img: boutiqueImg, eyebrow: "Boutique · Arusha Town", name: "Tulia Boutique Hotel & Spa", copy: "An urban refuge built around a courtyard of olive trees and stone arches.", href: "/hotels/boutique" },
  { img: cafeImg, eyebrow: "Lifestyle · Arusha", name: "Tulia Cafés", copy: "Slow mornings and curated afternoons in town and at the airport.", href: "/cafes" },
  { img: loungeImg, eyebrow: "Transit · KIA", name: "Kiota Coffee Lounge", copy: "Kilimanjaro International's elevated sanctuary before takeoff.", href: "/cafes" },
];

function HomePage() {
  return (
    <PageShell>
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Tulia Retreat at golden hour over the Tanzanian savannah" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1088} />
        <div className="absolute inset-0 bg-charcoal/30" />
        <div className="absolute inset-0 veil-bottom" />
        <div className="relative z-10 text-center text-ivory px-6 max-w-4xl reveal-up">
          <p className="eyebrow text-ivory/85 mb-6">Arusha · Kilimanjaro</p>
          <h1 className="font-serif text-6xl md:text-8xl italic leading-[1.05] mb-8">Luxury Rooted<br />in Stillness.</h1>
          <p className="text-ivory/85 text-lg max-w-xl mx-auto font-light leading-relaxed">A continuous Tanzanian sanctuary where wellness meets African elegance — one ecosystem of hotels, cafés, and quiet lounges.</p>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6">
          <BookingBar floating />
        </div>
      </header>

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <SectionHeader eyebrow="The Collection" title="Your seamless Tanzanian journey." intro="From the moment you touch down at Kilimanjaro International to the final sunset on the Arusha plains, Tulia threads luxury through every pause." />
          <Link to="/hotels" className="eyebrow border-b border-bronze pb-1 hover:text-bronze">View all destinations</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20">
          {properties.map((p, i) => (
            <Link key={p.name} to={p.href} className={`group block ${i % 2 === 1 ? "md:mt-24" : ""}`}>
              <div className="overflow-hidden aspect-[4/5] mb-6 bg-sand">
                <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.04]" />
              </div>
              <p className="eyebrow text-bronze mb-3">{p.eyebrow}</p>
              <h3 className="font-serif text-3xl italic mb-3 group-hover:text-bronze transition-colors">{p.name}</h3>
              <p className="text-charcoal/60 font-light max-w-md leading-relaxed">{p.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-olive text-ivory py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="eyebrow text-bronze-soft mb-6">The Smart Journey</p>
          <h2 className="font-serif text-4xl md:text-5xl italic mb-6">What brings you to our soil?</h2>
          <p className="text-ivory/60 font-light max-w-xl mx-auto mb-16 leading-relaxed">Choose an intent and we'll weave hotel, café, lounge, and ritual into one curated thread.</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {intents.map((i) => (
              <Link key={i.id} to="/journey" search={{ intent: i.id } as never} className="group p-8 border border-ivory/10 hover:border-bronze hover:bg-ivory/5 transition-all">
                <span className="block eyebrow text-ivory/60 group-hover:text-ivory">{i.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-charcoal text-ivory overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="eyebrow text-bronze mb-8">Continue Your Journey</p>
            <h2 className="font-serif text-5xl italic leading-[1.1] mb-8">Arriving at Kilimanjaro International?</h2>
            <p className="text-ivory/60 text-lg font-light leading-relaxed mb-12 italic">Our Kiota Coffee sanctuary awaits your arrival. Pre-book your transfer and lounge access to transition seamlessly from travel to stillness.</p>
            <div className="space-y-4 max-w-md">
              {["Airport Transfer to Arusha", "Kiota Lounge Access · KIA", "Welcome Spa Ritual at Retreat"].map((item) => (
                <div key={item} className="flex items-center justify-between border-b border-ivory/10 pb-4">
                  <span className="font-light">{item}</span>
                  <button className="text-bronze eyebrow border-b border-bronze">Add</button>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-bronze/10 blur-3xl rounded-full -z-10" />
            <img src={coffeeImg} alt="Single-origin Tanzanian coffee at Kiota Lounge" loading="lazy" className="w-full aspect-[4/5] object-cover" />
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-sand/40">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-1 mb-10 text-bronze">
            {Array.from({ length: 5 }).map((_, i) => <span key={i}>★</span>)}
          </div>
          <blockquote className="font-serif text-3xl md:text-5xl italic leading-[1.15] text-charcoal/85">
            "It felt as though the world slowed down the moment I stepped onto the terrace. Tulia isn't a hotel; it is a profound state of being."
          </blockquote>
          <div className="mt-12 space-y-2">
            <cite className="not-italic eyebrow">Elena R. · Zurich</cite>
            <p className="eyebrow text-charcoal/40">Tulia Guest Score · 9.8 / 10</p>
          </div>
        </div>
      </section>

      <ContinueJourney
        items={[
          { eyebrow: "Wellness", title: "Ancestral Healing Rituals", copy: "African botanical treatments designed to recalibrate the modern traveler.", href: "/wellness", image: spaImg },
          { eyebrow: "Lifestyle", title: "The Art of the Pause", copy: "Reserve a private tasting at Tulia Café before your next flight.", href: "/cafes", image: cafeImg },
        ]}
      />
    </PageShell>
  );
}
'@

# ── 4. AdminImageManager.tsx ───────────────────────────────────────────────────
$adminMgr = @'
import { useState, useRef, useCallback } from "react";
import { Search, Upload, CheckCircle, X, Download, Loader2, Image as ImageIcon, FolderOpen } from "lucide-react";

interface PixabayHit {
  id: number;
  webformatURL: string;
  largeImageURL: string;
  tags: string;
  user: string;
}

const DESTINATIONS = [
  { label: "Hero (savannah)", value: "src/assets/hero-savannah.jpg" },
  { label: "Property · Retreat", value: "src/assets/property-retreat.jpg" },
  { label: "Property · Boutique", value: "src/assets/property-boutique.jpg" },
  { label: "Property · Café", value: "src/assets/property-cafe.jpg" },
  { label: "Property · Lounge", value: "src/assets/property-lounge.jpg" },
  { label: "Feature · Coffee", value: "src/assets/feature-coffee.jpg" },
  { label: "Wellness · Spa", value: "src/assets/wellness-spa.jpg" },
  { label: "Rooms · Courtyard", value: "src/assets/room-courtyard.jpg" },
  { label: "Rooms · Olive Suite", value: "src/assets/room-olive.jpg" },
  { label: "Rooms · Garden Suite", value: "src/assets/room-garden.jpg" },
  { label: "Rooms · Acacia Suite", value: "src/assets/room-acacia.jpg" },
  { label: "Rooms · Garden Pavilion", value: "src/assets/room-pavilion.jpg" },
  { label: "Rooms · Olokai Villa", value: "src/assets/room-olokai.jpg" },
  { label: "Gallery (general)", value: "src/assets/gallery/" },
] as const;

const PIXABAY_KEY = (import.meta as any).env?.VITE_PIXABAY_API_KEY ?? "";

async function searchPixabay(query: string, page = 1): Promise<{ hits: PixabayHit[]; total: number }> {
  const url = new URL("https://pixabay.com/api/");
  url.searchParams.set("key", PIXABAY_KEY);
  url.searchParams.set("q", query);
  url.searchParams.set("image_type", "photo");
  url.searchParams.set("orientation", "horizontal");
  url.searchParams.set("per_page", "24");
  url.searchParams.set("page", String(page));
  url.searchParams.set("safesearch", "true");
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`Pixabay error ${res.status}`);
  const data = await res.json();
  return { hits: data.hits, total: data.totalHits };
}

async function downloadImage(url: string, filename: string) {
  const res = await fetch(url);
  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(blobUrl);
}

export function AdminImageManager() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PixabayHit[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [assignments, setAssignments] = useState<Record<number, { destination: string; filename: string }>>({});
  const [downloaded, setDownloaded] = useState<Set<number>>(new Set());
  const [downloading, setDownloading] = useState<Set<number>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [localPreviews, setLocalPreviews] = useState<{ name: string; url: string; destination: string }[]>([]);

  const doSearch = useCallback(async (p = 1) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { hits, total } = await searchPixabay(query.trim(), p);
      if (p === 1) setResults(hits); else setResults((prev) => [...prev, ...hits]);
      setTotal(total);
      setPage(p);
    } catch (e: any) {
      setError(e.message ?? "Search failed");
    } finally {
      setLoading(false);
    }
  }, [query]);

  const toggleSelect = (id: number) => {
    setSelected((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
    if (!assignments[id]) setAssignments((prev) => ({ ...prev, [id]: { destination: DESTINATIONS[0].value, filename: `tulia-${id}.jpg` } }));
  };

  const updateAssignment = (id: number, field: "destination" | "filename", value: string) =>
    setAssignments((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));

  const handleDownloadSelected = async () => {
    for (const id of selected) {
      const hit = results.find((h) => h.id === id);
      if (!hit) continue;
      const { filename } = assignments[id] ?? { filename: `tulia-${id}.jpg` };
      setDownloading((prev) => new Set(prev).add(id));
      try { await downloadImage(hit.largeImageURL, filename); setDownloaded((prev) => new Set(prev).add(id)); }
      finally { setDownloading((prev) => { const next = new Set(prev); next.delete(id); return next; }); }
    }
  };

  const handleLocalFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setLocalPreviews((prev) => [...prev, ...files.map((f) => ({ name: f.name, url: URL.createObjectURL(f), destination: DESTINATIONS[0].value }))]);
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <div className="bg-charcoal text-ivory px-8 py-6 flex items-center justify-between">
        <div>
          <p className="eyebrow text-bronze mb-1">Tulia Admin</p>
          <h1 className="font-serif text-3xl italic">Image Manager</h1>
        </div>
        <div className="flex gap-3">
          <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 bg-olive text-ivory px-5 py-2.5 eyebrow hover:bg-olive/80 transition-colors">
            <Upload className="size-4" /> Upload Local
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleLocalFiles} />
          {selected.size > 0 && (
            <button onClick={handleDownloadSelected} className="flex items-center gap-2 bg-bronze text-ivory px-5 py-2.5 eyebrow hover:bg-bronze/80 transition-colors">
              <Download className="size-4" /> Save {selected.size} image{selected.size > 1 ? "s" : ""}
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-10">
        <div className="flex gap-3 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-charcoal/40" />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && doSearch(1)}
              placeholder="Search Pixabay… e.g. Tanzania hotel room, African spa, boutique hotel"
              className="w-full pl-11 pr-4 py-3.5 border border-charcoal/20 bg-white focus:outline-none focus:border-bronze text-sm" />
          </div>
          <button onClick={() => doSearch(1)} disabled={loading} className="bg-olive text-ivory px-8 py-3.5 eyebrow hover:bg-charcoal transition-colors disabled:opacity-50 flex items-center gap-2">
            {loading && <Loader2 className="size-4 animate-spin" />} Search
          </button>
        </div>

        <div className="bg-sand/50 border border-charcoal/10 px-5 py-4 mb-8 flex items-start gap-3">
          <FolderOpen className="size-4 text-bronze mt-0.5 shrink-0" />
          <p className="text-sm text-charcoal/70 leading-relaxed">
            <strong className="text-charcoal">Admin workflow:</strong> Search, select images, assign each to a project destination, then click <em>Save images</em> to download into <code className="bg-charcoal/10 px-1 rounded text-xs">src/assets/</code>.
            Add <code className="bg-charcoal/10 px-1 rounded text-xs">VITE_PIXABAY_API_KEY=your_key</code> to <code className="bg-charcoal/10 px-1 rounded text-xs">.env</code> for full results.
          </p>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-3 mb-6 text-sm flex items-center gap-2"><X className="size-4" />{error}</div>}

        {localPreviews.length > 0 && (
          <div className="mb-12">
            <p className="eyebrow text-bronze mb-5">Local uploads — {localPreviews.length} file{localPreviews.length > 1 ? "s" : ""}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {localPreviews.map((p, idx) => (
                <div key={idx} className="border border-charcoal/10 bg-white overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                    <button onClick={() => setLocalPreviews((prev) => prev.filter((_, i) => i !== idx))} className="absolute top-2 right-2 size-6 bg-charcoal/70 text-ivory rounded-full grid place-items-center hover:bg-charcoal"><X className="size-3" /></button>
                  </div>
                  <div className="p-3 space-y-2">
                    <p className="text-xs text-charcoal/60 truncate">{p.name}</p>
                    <select value={p.destination} onChange={(e) => setLocalPreviews((prev) => prev.map((item, i) => i === idx ? { ...item, destination: e.target.value } : item))}
                      className="w-full text-xs border border-charcoal/15 bg-ivory px-2 py-1.5 focus:outline-none focus:border-bronze">
                      {DESTINATIONS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
                    </select>
                    <a href={p.url} download={p.name} className="flex items-center justify-center gap-1.5 w-full bg-olive text-ivory py-1.5 eyebrow text-[10px] hover:bg-charcoal transition-colors">
                      <Download className="size-3" /> Save to assets
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {results.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-5">
              <p className="eyebrow text-charcoal/60">{total.toLocaleString()} results · <span className="text-bronze">{selected.size} selected</span></p>
              {selected.size > 0 && <button onClick={() => setSelected(new Set())} className="eyebrow text-xs text-charcoal/50 hover:text-charcoal underline">Clear selection</button>}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-10">
              {results.map((hit) => {
                const isSelected = selected.has(hit.id);
                const isDone = downloaded.has(hit.id);
                const isLoading = downloading.has(hit.id);
                return (
                  <div key={hit.id} onClick={() => toggleSelect(hit.id)}
                    className={`relative cursor-pointer border-2 transition-all overflow-hidden group ${isSelected ? "border-bronze shadow-md" : "border-transparent hover:border-charcoal/30"}`}>
                    <div className="aspect-[4/3] overflow-hidden bg-sand">
                      <img src={hit.webformatURL} alt={hit.tags} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    {isSelected && <div className="absolute top-2 left-2"><div className="size-6 bg-bronze rounded-full grid place-items-center shadow"><CheckCircle className="size-4 text-ivory" /></div></div>}
                    {isDone && <div className="absolute top-2 right-2 bg-green-500 text-white eyebrow text-[9px] px-2 py-0.5 rounded-full">Saved</div>}
                    {isLoading && <div className="absolute inset-0 bg-charcoal/40 grid place-items-center"><Loader2 className="size-6 text-ivory animate-spin" /></div>}
                    <div className="absolute bottom-0 inset-x-0 bg-charcoal/70 text-ivory px-2 py-1 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                      <p className="text-[9px] leading-tight line-clamp-1">{hit.tags}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {selected.size > 0 && (
              <div className="bg-sand/40 border border-charcoal/10 p-8 mb-10">
                <p className="eyebrow text-bronze mb-6">Assign destinations</p>
                <div className="space-y-4">
                  {Array.from(selected).map((id) => {
                    const hit = results.find((h) => h.id === id);
                    if (!hit) return null;
                    const asgn = assignments[id] ?? { destination: DESTINATIONS[0].value, filename: `tulia-${id}.jpg` };
                    return (
                      <div key={id} className="flex items-center gap-4 bg-white border border-charcoal/8 p-4">
                        <img src={hit.webformatURL} alt={hit.tags} className="size-16 object-cover shrink-0" />
                        <div className="flex-1 grid sm:grid-cols-2 gap-3">
                          <select value={asgn.destination} onChange={(e) => updateAssignment(id, "destination", e.target.value)}
                            className="text-sm border border-charcoal/15 bg-ivory px-3 py-2 focus:outline-none focus:border-bronze">
                            {DESTINATIONS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
                          </select>
                          <input type="text" value={asgn.filename} onChange={(e) => updateAssignment(id, "filename", e.target.value)}
                            placeholder="filename.jpg" className="text-sm border border-charcoal/15 bg-ivory px-3 py-2 focus:outline-none focus:border-bronze" />
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); toggleSelect(id); }} className="text-charcoal/30 hover:text-charcoal"><X className="size-4" /></button>
                      </div>
                    );
                  })}
                </div>
                <button onClick={handleDownloadSelected} className="mt-6 flex items-center gap-2 bg-bronze text-ivory px-8 py-3 eyebrow hover:bg-charcoal transition-colors">
                  <Download className="size-4" /> Download & save {selected.size} image{selected.size > 1 ? "s" : ""} to src/assets/
                </button>
              </div>
            )}

            {results.length < total && (
              <div className="text-center">
                <button onClick={() => doSearch(page + 1)} disabled={loading} className="bg-charcoal text-ivory px-10 py-3.5 eyebrow hover:bg-olive transition-colors disabled:opacity-50 flex items-center gap-2 mx-auto">
                  {loading && <Loader2 className="size-4 animate-spin" />} Load more results
                </button>
              </div>
            )}
          </>
        )}

        {results.length === 0 && !loading && (
          <div className="text-center py-24">
            <ImageIcon className="size-12 text-charcoal/20 mx-auto mb-4" />
            <p className="font-serif text-2xl italic text-charcoal/40 mb-2">Search for images above</p>
            <p className="text-sm text-charcoal/30">Try: "Tanzania hotel", "Arusha spa", "African luxury room", "boutique hotel courtyard"</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminImageManager;
'@

# ── Write all files ────────────────────────────────────────────────────────────
Write-Host "Writing files to $root..." -ForegroundColor Cyan

# Find the correct path for SiteNav
$siteNavCandidates = @(
  "$root\src\components\site\SiteNav.tsx",
  "$root\src\components\SiteNav.tsx"
)
$siteNavPath = $null
foreach ($c in $siteNavCandidates) {
  if (Test-Path $c) { $siteNavPath = $c; break }
}
if (-not $siteNavPath) {
  # Create in components/site
  $dir = "$root\src\components\site"
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  $siteNavPath = "$dir\SiteNav.tsx"
}
[System.IO.File]::WriteAllText($siteNavPath, $siteNav, [System.Text.Encoding]::UTF8)
Write-Host "  ✓ SiteNav.tsx -> $siteNavPath" -ForegroundColor Green

# Find correct path for hotels slug
$slugCandidates = @(
  "$root\src\routes\hotels.`$slug.tsx",
  "$root\src\routes\hotels\`$slug.tsx"
)
$slugPath = $null
foreach ($c in $slugCandidates) {
  if (Test-Path $c) { $slugPath = $c; break }
}
if (-not $slugPath) {
  $slugPath = "$root\src\routes\hotels.`$slug.tsx"
  $dir = "$root\src\routes"
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
}
# Remove conflicting directory-style route if it exists
$conflictDir = "$root\src\routes\hotels"
if (Test-Path "$conflictDir\`$slug.tsx") {
  Remove-Item "$conflictDir\`$slug.tsx" -Force
  Write-Host "  ✓ Removed conflicting hotels/`$slug.tsx" -ForegroundColor Yellow
}
[System.IO.File]::WriteAllText($slugPath, $hotelsSlug, [System.Text.Encoding]::UTF8)
Write-Host "  ✓ hotels.`$slug.tsx -> $slugPath" -ForegroundColor Green

# index.tsx
$indexCandidates = @(
  "$root\src\routes\index.tsx",
  "$root\src\routes\_index.tsx"
)
$indexPath = $null
foreach ($c in $indexCandidates) {
  if (Test-Path $c) { $indexPath = $c; break }
}
if (-not $indexPath) { $indexPath = "$root\src\routes\index.tsx" }
[System.IO.File]::WriteAllText($indexPath, $indexTsx, [System.Text.Encoding]::UTF8)
Write-Host "  ✓ index.tsx -> $indexPath" -ForegroundColor Green

# AdminImageManager.tsx
$adminDir = "$root\src\components\admin"
if (-not (Test-Path $adminDir)) { New-Item -ItemType Directory -Path $adminDir -Force | Out-Null }
$adminPath = "$adminDir\AdminImageManager.tsx"
[System.IO.File]::WriteAllText($adminPath, $adminMgr, [System.Text.Encoding]::UTF8)
Write-Host "  ✓ AdminImageManager.tsx -> $adminPath" -ForegroundColor Green

Write-Host ""
Write-Host "All files written successfully!" -ForegroundColor Green
Write-Host "Now run: npm run build" -ForegroundColor Cyan
