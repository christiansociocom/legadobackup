import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase, useGSAP);
CustomEase.create("tulia-in", "0.16, 1, 0.3, 1");

const properties = [
  "Tulia Retreat & Spa",
  "Tulia Boutique Hotel & Spa",
  "Tulia Café Arusha Town",
  "Tulia Café Arusha Airport",
  "Kiota Coffee · KIA Lounge",
];

const journeys = ["Wellness & Spa", "Honeymoon", "Safari", "Business", "Airport Transit", "Cultural"];

export function BookingBar({ floating = false }: { floating?: boolean }) {
  const [property, setProperty] = useState(properties[0]);
  const [journey, setJourney] = useState(journeys[0]);
  const [guests, setGuests] = useState("2 Adults");
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    const fields = Array.from(ref.current?.querySelectorAll(".booking-field") ?? []);
    gsap.fromTo(
      fields,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "tulia-in",
      }
    );
  }, { scope: ref });

  const onBtnEnter = () => {
    gsap.to(btnRef.current, { scale: 1.02, duration: 0.35, ease: "power2.out" });
  };
  const onBtnLeave = () => {
    gsap.to(btnRef.current, { scale: 1, duration: 0.4, ease: "power2.inOut" });
  };

  return (
    <div
      ref={ref}
      className={`bg-ivory shadow-editorial flex flex-col md:flex-row items-stretch ${
        floating ? "p-2" : "p-2 border border-charcoal/10"
      }`}
    >
      <Field label="Property" className="booking-field opacity-0">
        <select
          value={property}
          onChange={(e) => setProperty(e.target.value)}
          className="w-full bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
        >
          {properties.map((p) => <option key={p}>{p}</option>)}
        </select>
      </Field>
      <Field label="Journey" border className="booking-field opacity-0">
        <select
          value={journey}
          onChange={(e) => setJourney(e.target.value)}
          className="w-full bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
        >
          {journeys.map((j) => <option key={j}>{j}</option>)}
        </select>
      </Field>
      <Field label="Guests" border className="booking-field opacity-0">
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
        >
          {["1 Adult", "2 Adults", "2 Adults · 1 Child", "Family · 4"].map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </Field>
      <button
        ref={btnRef}
        onMouseEnter={onBtnEnter}
        onMouseLeave={onBtnLeave}
        className="relative overflow-hidden bg-bronze text-ivory px-10 py-5 eyebrow group transition-none"
        style={{ willChange: "transform" }}
      >
        <span className="relative z-10">Check Availability</span>
        <span className="absolute inset-0 bg-olive translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)]" />
      </button>
    </div>
  );
}

function Field({
  label,
  children,
  border,
  className,
}: {
  label: string;
  children: React.ReactNode;
  border?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex-1 p-4 ${border ? "md:border-l border-charcoal/5" : ""} ${className ?? ""}`}>
      <span className="block eyebrow text-charcoal/40 mb-1">{label}</span>
      {children}
    </div>
  );
}
