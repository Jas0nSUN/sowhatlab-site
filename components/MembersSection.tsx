import { SectionHeader } from "@/components/SectionHeader";
import { members } from "@/src/data/members";

export function MembersSection() {
  return (
    <section id="members" className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Members / 成员网络"
          title="跨专业、跨年级、跨学校的 AI 学习与实践网络"
          description="soWHAT LAB 连接不同专业、不同年级、不同目标的学生。我们相信，AI 时代的学生能力不再只由专业决定，而由问题意识、工具使用、项目执行和持续输出共同决定。"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {members.map((member) => (
            <article key={`${member.name}-${member.project}`} className="rounded-[28px] border border-brand-charcoal/10 bg-brand-offwhite p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-black text-brand-charcoal">{member.name}</h3>
                  <p className="mt-1 text-xs font-bold text-brand-charcoal/56">
                    {member.school} / {member.year}
                  </p>
                </div>
                <span className="h-3 w-3 rounded-full bg-brand-orange" />
              </div>
              <p className="mt-5 text-sm font-bold text-brand-charcoal/72">{member.major}</p>
              <p className="mt-3 rounded-2xl bg-white px-3 py-2 text-xs font-black text-brand-orange shadow-sm">{member.track}</p>
              <p className="mt-4 text-sm leading-7 text-brand-charcoal/72">{member.project}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {member.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand-charcoal/66">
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
