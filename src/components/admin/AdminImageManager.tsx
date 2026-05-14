import { useState, useRef, useCallback } from "react";
import {
  Search,
  Upload,
  CheckCircle,
  X,
  Download,
  Loader2,
  Image as ImageIcon,
  FolderOpen,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface PixabayHit {
  id: number;
  webformatURL: string;
  largeImageURL: string;
  tags: string;
  user: string;
  views: number;
  downloads: number;
  likes: number;
  imageWidth: number;
  imageHeight: number;
}

interface SelectedImage {
  hit: PixabayHit;
  destination: string;
  filename: string;
}

// ─── Destination targets within the project ──────────────────────────────────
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

// ─── PIXABAY API key (public demo key — replace with real key in .env) ────────
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_API_KEY ?? "YOUR_KEY_HERE";

async function searchPixabay(
  query: string,
  page = 1
): Promise<{ hits: PixabayHit[]; total: number }> {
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

// ─── Download image as blob and trigger browser download ─────────────────────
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

// ─── Main component ───────────────────────────────────────────────────────────
export function AdminImageManager() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PixabayHit[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Selection state
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [assignments, setAssignments] = useState<
    Record<number, { destination: string; filename: string }>
  >({});

  // Upload / download tracking
  const [downloaded, setDownloaded] = useState<Set<number>>(new Set());
  const [downloading, setDownloading] = useState<Set<number>>(new Set());

  // File upload (local files)
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [localPreviews, setLocalPreviews] = useState<
    { name: string; url: string; destination: string }[]
  >([]);

  // ── Search ──────────────────────────────────────────────────────────────────
  const doSearch = useCallback(
    async (p = 1) => {
      if (!query.trim()) return;
      setLoading(true);
      setError(null);
      try {
        const { hits, total } = await searchPixabay(query.trim(), p);
        if (p === 1) setResults(hits);
        else setResults((prev) => [...prev, ...hits]);
        setTotal(total);
        setPage(p);
      } catch (e: any) {
        setError(e.message ?? "Search failed");
      } finally {
        setLoading(false);
      }
    },
    [query]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") doSearch(1);
  };

  // ── Selection ───────────────────────────────────────────────────────────────
  const toggleSelect = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    // Default assignment
    if (!assignments[id]) {
      setAssignments((prev) => ({
        ...prev,
        [id]: {
          destination: DESTINATIONS[0].value,
          filename: `tulia-${id}.jpg`,
        },
      }));
    }
  };

  const updateAssignment = (
    id: number,
    field: "destination" | "filename",
    value: string
  ) => {
    setAssignments((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: value },
    }));
  };

  // ── Download selected ────────────────────────────────────────────────────────
  const handleDownloadSelected = async () => {
    for (const id of selected) {
      const hit = results.find((h) => h.id === id);
      if (!hit) continue;
      const { filename } = assignments[id] ?? {
        filename: `tulia-${id}.jpg`,
      };
      setDownloading((prev) => new Set(prev).add(id));
      try {
        await downloadImage(hit.largeImageURL, filename);
        setDownloaded((prev) => new Set(prev).add(id));
      } finally {
        setDownloading((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }
    }
  };

  // ── Local file upload preview ────────────────────────────────────────────────
  const handleLocalFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const previews = files.map((f) => ({
      name: f.name,
      url: URL.createObjectURL(f),
      destination: DESTINATIONS[0].value,
    }));
    setLocalPreviews((prev) => [...prev, ...previews]);
  };

  const updateLocalDest = (idx: number, dest: string) => {
    setLocalPreviews((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, destination: dest } : p))
    );
  };

  const removeLocal = (idx: number) => {
    setLocalPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans">
      {/* Header */}
      <div className="bg-charcoal text-ivory px-8 py-6 flex items-center justify-between">
        <div>
          <p className="eyebrow text-bronze mb-1">Tulia Admin</p>
          <h1 className="font-serif text-3xl italic">Image Manager</h1>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 bg-olive text-ivory px-5 py-2.5 eyebrow hover:bg-olive/80 transition-colors"
          >
            <Upload className="size-4" />
            Upload Local
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleLocalFiles}
          />
          {selected.size > 0 && (
            <button
              onClick={handleDownloadSelected}
              className="flex items-center gap-2 bg-bronze text-ivory px-5 py-2.5 eyebrow hover:bg-bronze/80 transition-colors"
            >
              <Download className="size-4" />
              Save {selected.size} image{selected.size > 1 ? "s" : ""}
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* ── Search bar ────────────────────────────────────────── */}
        <div className="flex gap-3 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-charcoal/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search Pixabay… e.g. Tanzania hotel room, African spa, Arusha"
              className="w-full pl-11 pr-4 py-3.5 border border-charcoal/20 bg-white focus:outline-none focus:border-bronze text-sm"
            />
          </div>
          <button
            onClick={() => doSearch(1)}
            disabled={loading}
            className="bg-olive text-ivory px-8 py-3.5 eyebrow hover:bg-charcoal transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            Search
          </button>
        </div>

        {/* ── Info banner ───────────────────────────────────────── */}
        <div className="bg-sand/50 border border-charcoal/10 px-5 py-4 mb-8 flex items-start gap-3">
          <FolderOpen className="size-4 text-bronze mt-0.5 shrink-0" />
          <p className="text-sm text-charcoal/70 leading-relaxed">
            <strong className="text-charcoal">Admin workflow:</strong> Search
            images below, select the ones you want, assign each to a project
            destination, then click{" "}
            <em>Save images</em> — they'll download directly into your{" "}
            <code className="bg-charcoal/10 px-1 rounded text-xs">
              src/assets/
            </code>{" "}
            folder. Or upload your own local files using the Upload button above.
            Replace{" "}
            <code className="bg-charcoal/10 px-1 rounded text-xs">
              VITE_PIXABAY_API_KEY
            </code>{" "}
            in <code className="bg-charcoal/10 px-1 rounded text-xs">.env</code>{" "}
            with your free Pixabay key for full access.
          </p>
        </div>

        {/* ── Error ─────────────────────────────────────────────── */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-3 mb-6 text-sm flex items-center gap-2">
            <X className="size-4" />
            {error}
          </div>
        )}

        {/* ── Local uploads preview ─────────────────────────────── */}
        {localPreviews.length > 0 && (
          <div className="mb-12">
            <p className="eyebrow text-bronze mb-5">
              Local uploads — {localPreviews.length} file
              {localPreviews.length > 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {localPreviews.map((p, idx) => (
                <div
                  key={idx}
                  className="border border-charcoal/10 bg-white overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={p.url}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeLocal(idx)}
                      className="absolute top-2 right-2 size-6 bg-charcoal/70 text-ivory rounded-full grid place-items-center hover:bg-charcoal"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                  <div className="p-3 space-y-2">
                    <p className="text-xs text-charcoal/60 truncate">{p.name}</p>
                    <select
                      value={p.destination}
                      onChange={(e) => updateLocalDest(idx, e.target.value)}
                      className="w-full text-xs border border-charcoal/15 bg-ivory px-2 py-1.5 focus:outline-none focus:border-bronze"
                    >
                      {DESTINATIONS.map((d) => (
                        <option key={d.value} value={d.value}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                    <a
                      href={p.url}
                      download={p.name}
                      className="flex items-center justify-center gap-1.5 w-full bg-olive text-ivory py-1.5 eyebrow text-[10px] hover:bg-charcoal transition-colors"
                    >
                      <Download className="size-3" />
                      Save to assets
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Search results ────────────────────────────────────── */}
        {results.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-5">
              <p className="eyebrow text-charcoal/60">
                {total.toLocaleString()} results ·{" "}
                <span className="text-bronze">
                  {selected.size} selected
                </span>
              </p>
              {selected.size > 0 && (
                <button
                  onClick={() => setSelected(new Set())}
                  className="eyebrow text-xs text-charcoal/50 hover:text-charcoal underline"
                >
                  Clear selection
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-10">
              {results.map((hit) => {
                const isSelected = selected.has(hit.id);
                const isDone = downloaded.has(hit.id);
                const isLoading = downloading.has(hit.id);

                return (
                  <div
                    key={hit.id}
                    onClick={() => toggleSelect(hit.id)}
                    className={`relative cursor-pointer border-2 transition-all overflow-hidden group ${
                      isSelected
                        ? "border-bronze shadow-md"
                        : "border-transparent hover:border-charcoal/30"
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-sand">
                      <img
                        src={hit.webformatURL}
                        alt={hit.tags}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Selection check */}
                    {isSelected && (
                      <div className="absolute top-2 left-2">
                        <div className="size-6 bg-bronze rounded-full grid place-items-center shadow">
                          <CheckCircle className="size-4 text-ivory" />
                        </div>
                      </div>
                    )}

                    {/* Download done badge */}
                    {isDone && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white eyebrow text-[9px] px-2 py-0.5 rounded-full">
                        Saved
                      </div>
                    )}

                    {isLoading && (
                      <div className="absolute inset-0 bg-charcoal/40 grid place-items-center">
                        <Loader2 className="size-6 text-ivory animate-spin" />
                      </div>
                    )}

                    {/* Tag tooltip on hover */}
                    <div className="absolute bottom-0 inset-x-0 bg-charcoal/70 text-ivory px-2 py-1 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                      <p className="text-[9px] leading-tight line-clamp-1">
                        {hit.tags}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── Assignment panel (shown when items selected) ── */}
            {selected.size > 0 && (
              <div className="bg-sand/40 border border-charcoal/10 p-8 mb-10">
                <p className="eyebrow text-bronze mb-6">
                  Assign destinations
                </p>
                <div className="space-y-4">
                  {Array.from(selected).map((id) => {
                    const hit = results.find((h) => h.id === id);
                    if (!hit) return null;
                    const asgn = assignments[id] ?? {
                      destination: DESTINATIONS[0].value,
                      filename: `tulia-${id}.jpg`,
                    };
                    return (
                      <div
                        key={id}
                        className="flex items-center gap-4 bg-white border border-charcoal/8 p-4"
                      >
                        <img
                          src={hit.webformatURL}
                          alt={hit.tags}
                          className="size-16 object-cover shrink-0"
                        />
                        <div className="flex-1 grid sm:grid-cols-2 gap-3">
                          <select
                            value={asgn.destination}
                            onChange={(e) =>
                              updateAssignment(id, "destination", e.target.value)
                            }
                            className="text-sm border border-charcoal/15 bg-ivory px-3 py-2 focus:outline-none focus:border-bronze"
                          >
                            {DESTINATIONS.map((d) => (
                              <option key={d.value} value={d.value}>
                                {d.label}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={asgn.filename}
                            onChange={(e) =>
                              updateAssignment(id, "filename", e.target.value)
                            }
                            placeholder="filename.jpg"
                            className="text-sm border border-charcoal/15 bg-ivory px-3 py-2 focus:outline-none focus:border-bronze"
                          />
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSelect(id);
                          }}
                          className="text-charcoal/30 hover:text-charcoal"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
                <button
                  onClick={handleDownloadSelected}
                  className="mt-6 flex items-center gap-2 bg-bronze text-ivory px-8 py-3 eyebrow hover:bg-charcoal transition-colors"
                >
                  <Download className="size-4" />
                  Download & save {selected.size} image
                  {selected.size > 1 ? "s" : ""} to{" "}
                  <code className="ml-1">src/assets/</code>
                </button>
              </div>
            )}

            {/* Load more */}
            {results.length < total && (
              <div className="text-center">
                <button
                  onClick={() => doSearch(page + 1)}
                  disabled={loading}
                  className="bg-charcoal text-ivory px-10 py-3.5 eyebrow hover:bg-olive transition-colors disabled:opacity-50 flex items-center gap-2 mx-auto"
                >
                  {loading && <Loader2 className="size-4 animate-spin" />}
                  Load more results
                </button>
              </div>
            )}
          </>
        )}

        {/* Empty state */}
        {results.length === 0 && !loading && (
          <div className="text-center py-24">
            <ImageIcon className="size-12 text-charcoal/20 mx-auto mb-4" />
            <p className="font-serif text-2xl italic text-charcoal/40 mb-2">
              Search for images above
            </p>
            <p className="text-sm text-charcoal/30">
              Try: "Tanzania hotel", "Arusha spa", "African luxury room",
              "boutique hotel courtyard"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminImageManager;
