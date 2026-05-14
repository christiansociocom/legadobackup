import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");

type Review = {
  id: string;
  rating: number;
  title: string | null;
  body: string;
  created_at: string;
  user_id: string;
};

const schema = z.object({
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().max(120).optional(),
  body: z.string().trim().min(10, "Tell us a little more (min 10 chars)").max(2000),
});

export function Reviews({ property }: { property: string }) {
  const { user } = useAuth();
  const [items, setItems] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  async function load() {
    const { data } = await supabase
      .from("reviews")
      .select("id,rating,title,body,created_at,user_id")
      .eq("property", property)
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(20);
    setItems((data ?? []) as Review[]);
  }

  useEffect(() => { load(); }, [property]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!user) return;
    const parsed = schema.safeParse({ rating, title: title || undefined, body });
    if (!parsed.success) { setErr(parsed.error.issues[0].message); return; }
    setLoading(true);
    const { error } = await supabase.from("reviews").insert({
      user_id: user.id, property, rating, title: title || null, body,
    });
    setLoading(false);
    if (error) { setErr(error.message); return; }
    setTitle(""); setBody(""); setRating(5);
    load();
  }

  const avg = items.length
    ? (items.reduce((a, r) => a + r.rating, 0) / items.length).toFixed(1)
    : null;

  // Header entrance
  useGSAP(() => {
    const h2 = headRef.current?.querySelector("h2");
    if (h2) {
      const split = SplitText.create(h2, { type: "lines", linesClass: "overflow-hidden block" });
      gsap.fromTo(
        split.lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0, opacity: 1, stagger: 0.08, duration: 1.0, ease: "tulia-in",
          scrollTrigger: { trigger: headRef.current, start: "top 80%" },
        }
      );
      return () => split.revert();
    }
  }, { scope: headRef });

  // DrawSVG rule
  useGSAP(() => {
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { drawSVG: "0%" },
        {
          drawSVG: "100%", duration: 1.4, ease: "power2.inOut",
          scrollTrigger: { trigger: lineRef.current, start: "top 85%" },
        }
      );
    }
  }, { scope: sectionRef });

  // Review items entrance
  useGSAP(() => {
    const lis = Array.from(listRef.current?.querySelectorAll("li") ?? []);
    if (lis.length) {
      gsap.fromTo(
        lis,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, stagger: 0.1, duration: 0.9, ease: "tulia-in",
          scrollTrigger: { trigger: listRef.current, start: "top 80%" },
        }
      );
    }
  }, { scope: listRef, dependencies: [items] });

  // Form entrance
  useGSAP(() => {
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: "tulia-in",
          scrollTrigger: { trigger: formRef.current, start: "top 82%" },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-28 px-6 bg-ivory">
      <div className="max-w-4xl mx-auto">
        <div ref={headRef}>
          <p className="eyebrow text-bronze mb-4">Voices of Tulia</p>
          <h2 className="font-serif text-4xl italic mb-2">Guest reflections</h2>
          {avg && (
            <p className="text-charcoal/55 font-light mb-2">
              Average{" "}
              <span className="font-serif italic text-bronze">{avg}</span> ★ · {items.length} reviews
            </p>
          )}
        </div>

        {/* DrawSVG rule */}
        <svg className="w-full h-px mt-8 mb-14" viewBox="0 0 800 1" preserveAspectRatio="none">
          <line ref={lineRef} x1="0" y1="0.5" x2="800" y2="0.5"
            stroke="oklch(0.36 0.025 120 / 0.12)" strokeWidth="1" />
        </svg>

        {/* Review list */}
        <ul ref={listRef} className="space-y-8 mb-20">
          {items.map((r) => (
            <li key={r.id} className="border-l-2 border-bronze/40 pl-8 py-2">
              <p className="eyebrow text-bronze mb-2 text-sm">
                {"★".repeat(r.rating)}
                <span className="text-charcoal/20">{"★".repeat(5 - r.rating)}</span>
              </p>
              {r.title && (
                <p className="font-serif text-xl italic mb-2">{r.title}</p>
              )}
              <p className="font-light text-charcoal/65 leading-relaxed">{r.body}</p>
              <p className="eyebrow text-charcoal/30 mt-3 text-[10px]">
                {new Date(r.created_at).toLocaleDateString("en-GB", {
                  day: "numeric", month: "long", year: "numeric",
                })}
              </p>
            </li>
          ))}
          {items.length === 0 && (
            <p className="font-light text-charcoal/45 italic">
              Be the first to share your stay.
            </p>
          )}
        </ul>

        {/* Submit form */}
        {user ? (
          <form
            ref={formRef}
            onSubmit={submit}
            className="bg-sand/30 p-10 border border-charcoal/6 space-y-5 opacity-0"
          >
            <p className="eyebrow text-bronze mb-4">Share your reflection</p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  onClick={() => setRating(n)}
                  className={`text-2xl transition-colors duration-200 ${
                    n <= rating ? "text-bronze" : "text-charcoal/15"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              placeholder="A title (optional)"
              className="w-full p-3 border border-charcoal/10 bg-ivory text-sm font-light focus:outline-none focus:border-bronze transition-colors"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              maxLength={2000}
              rows={4}
              placeholder="Tell us about your stay…"
              className="w-full p-3 border border-charcoal/10 bg-ivory text-sm font-light focus:outline-none focus:border-bronze transition-colors resize-none"
              required
            />
            {err && <p className="text-sm text-destructive">{err}</p>}
            <button
              disabled={loading}
              className="relative overflow-hidden bg-olive text-ivory px-8 py-3 eyebrow group disabled:opacity-50"
            >
              <span className="relative z-10">{loading ? "Sending…" : "Submit reflection"}</span>
              <span className="absolute inset-0 bg-charcoal translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)]" />
            </button>
          </form>
        ) : (
          <p className="text-center font-light text-charcoal/55">
            <Link to="/auth" className="text-bronze underline-offset-4 hover:underline">
              Sign in
            </Link>{" "}
            to share your reflection.
          </p>
        )}
      </div>
    </section>
  );
}
