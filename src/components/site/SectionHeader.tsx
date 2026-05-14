export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow text-bronze mb-6">{eyebrow}</p>}
      <h2 className="font-serif text-4xl md:text-5xl italic leading-[1.1] mb-6">{title}</h2>
      {intro && <p className="text-charcoal/60 font-light leading-relaxed">{intro}</p>}
    </div>
  );
}
