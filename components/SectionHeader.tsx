type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({ eyebrow, title, description, align = "left" }: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-brand-orange">{eyebrow}</p>
      <h2 className="text-balance font-display text-3xl font-black leading-tight text-brand-charcoal md:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-pretty text-base leading-8 text-brand-charcoal/72 md:text-lg">{description}</p> : null}
    </div>
  );
}
