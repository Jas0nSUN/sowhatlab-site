type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({ eyebrow, title, description, align = "left" }: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`mb-4 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-brand-orange ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-2 w-2 rounded-full bg-brand-mint" />
        {eyebrow}
      </p>
      <h2 className="text-balance font-display text-3xl font-extrabold leading-[1.12] text-brand-charcoal md:text-[2.65rem]">{title}</h2>
      {description ? <p className="mt-5 text-pretty text-base leading-8 text-brand-charcoal/68 md:text-lg">{description}</p> : null}
    </div>
  );
}
