import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { members } from "@/src/data/members";

export function MembersSection() {
  return (
    <section id="members" className="bg-white px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeader
            eyebrow="Members / 成员网络"
            title="面向愿意真正行动的大学生"
            description="不同专业、不同年级、不同目标都可以加入。重要的是愿意学习 AI、做项目、组队、参赛、复盘，并把成果展示出来。"
          />
          <div className="visual-frame relative aspect-[1.76] overflow-hidden rounded-lg p-2">
            <Image src="/generated/sowhat-v6-network.png" alt="Mascot connecting student builders, mentors, and project cards" fill className="rounded-md object-cover" />
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {members.map((member) => (
            <article key={`${member.name}-${member.project}`} className="soft-card rounded-lg bg-brand-offwhite p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-extrabold text-brand-charcoal">{member.name}</h3>
                  <p className="mt-1 text-xs font-bold text-brand-charcoal/56">
                    {member.school} / {member.year}
                  </p>
                </div>
                <span className="h-3 w-3 rounded-full border border-brand-charcoal bg-brand-orange" />
              </div>
              <p className="mt-5 text-sm font-bold text-brand-charcoal/72">{member.major}</p>
              <p className="mt-3 rounded-lg border border-brand-charcoal/10 bg-white/88 px-3 py-2 text-xs font-extrabold text-brand-orange shadow-sm">{member.track}</p>
              <p className="mt-4 text-sm leading-7 text-brand-charcoal/72">{member.project}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {member.tags.map((tag) => (
                  <span key={tag} className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-brand-charcoal/66">
                    {tag}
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
