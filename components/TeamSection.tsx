import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { coreTeam } from "@/src/data/team";

export function TeamSection() {
  const founder = coreTeam.find((member) => member.featured);
  const leads = coreTeam.filter((member) => !member.featured);

  return (
    <section id="team" className="bg-brand-offwhite px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.42fr] lg:items-end">
          <SectionHeader
            eyebrow="Core Team / 主理人团队"
            title="学生自组织，但用认真交付项目的方式运转"
            description="主理人团队负责训练营设计、项目推进、社群连接、内容沉淀和成果展示。现在先把 V1 跑稳，后续逐步扩展角色。"
          />
          <div className="visual-frame relative hidden aspect-[1.3] overflow-hidden rounded-lg p-2 lg:block">
            <Image src="/generated/sowhat-v6-network.png" alt="Mascot connecting student builders, mentors, and project cards" fill className="rounded-md object-cover" />
          </div>
        </div>

        {founder ? (
          <article className="soft-card mt-12 grid gap-8 rounded-lg bg-white p-7 md:grid-cols-[240px_1fr] md:p-10">
            <Avatar initials={founder.initials} large />
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-orange">{founder.role}</p>
              <h3 className="mt-3 text-4xl font-extrabold text-brand-charcoal">{founder.name}</h3>
              <p className="mt-5 text-lg leading-8 text-brand-charcoal/74">{founder.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {founder.focus.map((item) => (
                  <span key={item} className="rounded-xl bg-brand-yellow/40 px-3 py-2 text-xs font-extrabold text-brand-charcoal">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ) : null}

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {leads.map((member) => (
            <article key={member.role} className="soft-card rounded-lg bg-white p-6">
              <div className="flex items-start gap-4">
                <Avatar initials={member.initials} />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-orange">{member.role}</p>
                  <h3 className="mt-2 text-xl font-extrabold text-brand-charcoal">{member.name}</h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-brand-charcoal/70">{member.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {member.focus.map((item) => (
                  <span key={item} className="rounded-xl bg-brand-offwhite px-3 py-1.5 text-xs font-semibold text-brand-charcoal/72">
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
      className={`flex shrink-0 items-center justify-center rounded-lg border-4 border-brand-charcoal bg-[linear-gradient(135deg,#ffc83d,#ff9a1f)] font-extrabold text-brand-charcoal shadow-lift ${
        large ? "h-52 w-52 text-5xl" : "h-20 w-20 text-xl"
      }`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
