import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { PageShell, PageHero } from "@/components/site/PageShell";
import retreatImg from "@/assets/property-retreat.jpg";

type Booking = {
  id: string; property: string; journey: string | null;
  check_in: string | null; check_out: string | null;
  guests: string | null; status: string; notes: string | null;
  created_at: string;
};

type Profile = { full_name: string | null; phone: string | null; language: string };

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({
    meta: [
      { title: "My Journey · Tulia Group" },
      { name: "description", content: "Your bookings, profile, and curated journey across the Tulia ecosystem." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { user, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from("bookings").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setBookings((data ?? []) as Booking[]));
    supabase.from("profiles").select("full_name,phone,language").eq("id", user.id).maybeSingle()
      .then(({ data }) => setProfile((data as Profile) ?? { full_name: "", phone: "", language: "en" }));
  }, [user]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !profile) return;
    setSavingProfile(true);
    await supabase.from("profiles").upsert({ id: user.id, ...profile });
    setSavingProfile(false);
  }

  async function handleSignOut() {
    await signOut();
    navigate({ to: "/" });
  }

  return (
    <PageShell>
      <PageHero
        eyebrow="My Journey"
        title="Karibu nyumbani."
        intro={user?.email ? `Signed in as ${user.email}` : undefined}
        image={retreatImg}
      />

      <section className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <div>
            <p className="eyebrow text-bronze mb-3">Reservations</p>
            <h2 className="font-serif text-3xl italic mb-8">Your stays & journeys</h2>
            {bookings.length === 0 ? (
              <p className="font-light text-charcoal/60">
                No reservations yet. <Link to="/hotels" className="text-bronze underline-offset-4 hover:underline">Browse properties →</Link>
              </p>
            ) : (
              <ul className="space-y-4">
                {bookings.map((b) => (
                  <li key={b.id} className="bg-ivory border border-charcoal/10 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                      <p className="font-serif text-xl">{b.property}</p>
                      <p className="text-sm text-charcoal/60">
                        {b.journey ?? "—"} · {b.guests ?? "—"} · {b.check_in ?? "TBD"} → {b.check_out ?? "TBD"}
                      </p>
                    </div>
                    <span className="eyebrow px-3 py-1 border border-bronze/40 text-bronze">{b.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <aside className="space-y-8">
          <div className="bg-sand/40 p-8 border border-charcoal/5">
            <p className="eyebrow text-bronze mb-3">Profile</p>
            {profile && (
              <form onSubmit={saveProfile} className="space-y-4">
                <input className="auth-input" placeholder="Full name"
                  value={profile.full_name ?? ""} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} />
                <input className="auth-input" placeholder="Phone"
                  value={profile.phone ?? ""} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
                <select className="auth-input" value={profile.language}
                  onChange={(e) => setProfile({ ...profile, language: e.target.value })}>
                  <option value="en">English</option><option value="sw">Kiswahili</option>
                  <option value="de">Deutsch</option><option value="fr">Français</option>
                </select>
                <button disabled={savingProfile} className="w-full bg-olive text-ivory py-3 eyebrow hover:bg-charcoal transition-colors disabled:opacity-50">
                  {savingProfile ? "Saving…" : "Save"}
                </button>
              </form>
            )}
          </div>

          {isAdmin && (
            <Link to="/admin" className="block bg-charcoal text-ivory p-6 text-center eyebrow hover:bg-bronze transition-colors">
              Open Admin Dashboard →
            </Link>
          )}

          <button onClick={handleSignOut} className="w-full border border-charcoal/15 py-3 eyebrow hover:bg-charcoal hover:text-ivory transition-colors">
            Sign Out
          </button>
        </aside>
      </section>
      <style>{`.auth-input{width:100%;padding:.75rem 1rem;border:1px solid rgba(45,45,45,.15);background:#fff;font-size:.9rem;outline:none}`}</style>
    </PageShell>
  );
}
