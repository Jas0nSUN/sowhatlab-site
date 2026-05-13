import { SectionHeader } from "@/components/SectionHeader";
import { coreTeam } from "@/src/data/team";

export function TeamSection() {
  const founder = coreTeam.find((member) => member.featured);
  const leads = coreTeam.filter((member) => !member.featured);

  return (
    <section id="team" className="bg-brand-offwhite px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Core Team / 主理人团队" title="学生自组织，但用认真做项目的方式运转" />

        {founder ? (
          <article className="mt-12 grid gap-8 rounded-[36px] border border-brand-charcoal/10 bg-white p-7 shadow-soft md:grid-cols-[260px_1fr] md:p-10">
            <Avatar initials={founder.initials} large />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-orange">{founder.role}</p>
              <h3 className="mt-3 text-4xl font-black text-brand-charcoal">{founder.name}</h3>
              <p className="mt-5 text-lg leading-8 text-brand-charcoal/74">{founder.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {founder.focus.map((item) => (
                  <span key={item} className="rounded-full bg-brand-yellow/40 px-3 py-2 text-xs font-black text-brand-charcoal">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ) : null}

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {leads.map((member) => (
            <article key={member.role} className="rounded-[30px] border border-brand-charcoal/10 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <Avatar initials={member.initials} />
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-brand-orange">{member.role}</p>
                  <h3 className="mt-2 text-xl font-black text-brand-charcoal">{member.name}</h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-brand-charcoal/70">{member.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {member.focus.map((item) => (
                  <span key={item} className="rounded-full bg-brand-offwhite px-3 py-1.5 text-xs font-bold text-brand-charcoal/72">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Avatar({ initials, large = false }: { initials: string; large?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-[30px] border-4 border-brand-charcoal bg-[radial-gradient(circle_at_28%_22%,#fff5d6,transparent_36%),linear-gradient(135deg,#ffc83d,#ff9a1f)] font-black text-brand-charcoal shadow-lift ${
        large ? "h-56 w-56 text-5xl" : "h-20 w-20 text-xl"
      }`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
