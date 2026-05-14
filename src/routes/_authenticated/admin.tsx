import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageShell, PageHero } from "@/components/site/PageShell";
import boutiqueImg from "@/assets/property-boutique.jpg";

type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
type Booking = {
  id: string; user_id: string; property: string; journey: string | null;
  check_in: string | null; check_out: string | null; guests: string | null;
  status: BookingStatus; created_at: string;
};
type Review = { id: string; property: string; rating: number; title: string | null; body: string; published: boolean; created_at: string };

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    if (typeof window === "undefined") return;
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) throw redirect({ to: "/auth", search: { redirect: "/admin" } });
    const { data } = await supabase.from("user_roles").select("role")
      .eq("user_id", sess.session.user.id).eq("role", "admin");
    if (!data || data.length === 0) throw redirect({ to: "/account" });
  },
  head: () => ({
    meta: [
      { title: "Admin · Tulia Group" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [tab, setTab] = useState<"bookings" | "reviews">("bookings");

  async function reload() {
    const [b, r] = await Promise.all([
      supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(100),
      supabase.from("reviews").select("*").order("created_at", { ascending: false }).limit(100),
    ]);
    setBookings((b.data ?? []) as Booking[]);
    setReviews((r.data ?? []) as Review[]);
  }
  useEffect(() => { reload(); }, []);

  async function setStatus(id: string, status: string) {
    await supabase.from("bookings").update({ status: status as BookingStatus }).eq("id", id);
    reload();
  }
  async function togglePublish(r: Review) {
    await supabase.from("reviews").update({ published: !r.published }).eq("id", r.id);
    reload();
  }

  return (
    <PageShell>
      <PageHero eyebrow="Admin" title="The studio." intro="Bookings, reviews & curated media." image={boutiqueImg} />

      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-6 border-b border-charcoal/10 mb-8">
          {(["bookings", "reviews"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`eyebrow pb-3 -mb-px border-b-2 transition-colors ${tab === t ? "border-bronze text-bronze" : "border-transparent text-charcoal/50"}`}>
              {t}
            </button>
          ))}
          <Link to="/admin/media" className="ml-auto eyebrow text-charcoal/60 hover:text-bronze">Media library →</Link>
        </div>

        {tab === "bookings" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left eyebrow text-charcoal/40 border-b border-charcoal/10">
                <tr><th className="py-3">Property</th><th>Journey</th><th>Dates</th><th>Guests</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-b border-charcoal/5">
                    <td className="py-4 font-serif">{b.property}</td>
                    <td className="font-light">{b.journey ?? "—"}</td>
                    <td className="font-light">{b.check_in ?? "—"} → {b.check_out ?? "—"}</td>
                    <td className="font-light">{b.guests ?? "—"}</td>
                    <td><span className="eyebrow text-bronze">{b.status}</span></td>
                    <td className="text-right">
                      <select value={b.status} onChange={(e) => setStatus(b.id, e.target.value)}
                        className="text-xs border border-charcoal/15 px-2 py-1 bg-transparent">
                        {["pending", "confirmed", "cancelled", "completed"].map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && <tr><td colSpan={6} className="py-12 text-center text-charcoal/40 font-light italic">No bookings yet.</td></tr>}
              </tbody>
            </table>
          </div>
        )}

        {tab === "reviews" && (
          <ul className="space-y-4">
            {reviews.map((r) => (
              <li key={r.id} className="bg-ivory border border-charcoal/10 p-6 flex items-start justify-between gap-6">
                <div>
                  <p className="eyebrow text-bronze">{r.property} · {"★".repeat(r.rating)}</p>
                  {r.title && <p className="font-serif text-xl mt-1">{r.title}</p>}
                  <p className="font-light text-charcoal/70 mt-2">{r.body}</p>
                </div>
                <button onClick={() => togglePublish(r)}
                  className="eyebrow border border-charcoal/15 px-4 py-2 hover:bg-charcoal hover:text-ivory transition-colors">
                  {r.published ? "Unpublish" : "Publish"}
                </button>
              </li>
            ))}
            {reviews.length === 0 && <p className="text-center text-charcoal/40 italic font-light py-12">No reviews yet.</p>}
          </ul>
        )}
      </section>
    </PageShell>
  );
}
