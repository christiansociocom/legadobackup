import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Download } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import cafeImg from "@/assets/property-cafe.jpg";

const PIXABAY_KEY = "55447249-64d7fb601e716b735735c6700";

type PixabayHit = {
  id: number;
  webformatURL: string;
  largeImageURL: string;
  tags: string;
  user: string;
  imageWidth: number;
  imageHeight: number;
};

export const Route = createFileRoute("/admin/media")({
  head: () => ({
    meta: [
      { title: "Media Library — Tulia Admin" },
      { name: "description", content: "Search the Pixabay free image library and curate media for Tulia properties." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: MediaPage,
});

function MediaPage() {
  const [query, setQuery] = useState("safari tanzania");
  const [hits, setHits] = useState<PixabayHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function search(q: string) {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const url = `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(q)}&image_type=photo&orientation=horizontal&per_page=24&safesearch=true`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Pixabay returned ${res.status}`);
      const data = await res.json();
      setHits(data.hits ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell>
      <PageHero
        eyebrow="Admin · Media"
        title="The library of images."
        intro="Search the Pixabay free library to curate visual material for Tulia properties."
        image={cafeImg}
      />

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            search(query);
          }}
          className="flex border border-charcoal/15 mb-4 max-w-2xl"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search images — e.g. 'serengeti sunrise'"
            className="flex-1 px-6 py-4 bg-ivory text-charcoal placeholder:text-charcoal/40 focus:outline-none"
          />
          <button type="submit" className="bg-olive text-ivory px-8 eyebrow flex items-center gap-2 hover:bg-charcoal transition-colors">
            <Search className="size-4" /> Search
          </button>
        </form>
        <p className="eyebrow text-charcoal/40 mb-12">
          Powered by Pixabay · {hits.length} results
          {error && <span className="text-destructive ml-2">· {error}</span>}
        </p>

        {loading && <p className="font-serif italic text-charcoal/50">Searching the library…</p>}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {hits.map((h) => (
            <a
              key={h.id}
              href={h.largeImageURL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden bg-sand aspect-[4/3]"
              title={h.tags}
            >
              <img src={h.webformatURL} alt={h.tags} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors flex items-end p-3">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-ivory">
                  <p className="eyebrow flex items-center gap-2"><Download className="size-3" /> Open original</p>
                  <p className="text-[10px] mt-1 text-ivory/70">© {h.user} · Pixabay</p>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-20 p-8 border border-bronze/30 bg-bronze/5">
          <p className="eyebrow text-bronze mb-3">Note · Admin uploads</p>
          <p className="font-light text-charcoal/70 leading-relaxed">
            To save selected images directly to Tulia properties (galleries, hero images,
            menus), enable Lovable Cloud — it provides authenticated admin access and
            file storage. The current screen is a search-only preview using the public
            Pixabay API.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
