import { SectionHeader } from "@/components/SectionHeader";
import { mentors } from "@/src/data/mentors";

export function MentorsSection() {
  return (
    <section id="mentors" className="motif-field bg-brand-offwhite px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Mentors & Guests / 特邀嘉宾与导师"
          title="Guest Speakers、Project Reviewers 和高质量伙伴网络"
          description="真实嘉宾会逐步公布。V1 阶段先明确邀请方向：AI Product、AI Engineering、Research、Competition、Startup、Career Development。"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {mentors.map((mentor) => (
            <article key={`${mentor.name}-${mentor.topic}`} className="soft-card rounded-lg bg-white p-6">
              <span className="rounded-lg border border-brand-charcoal/10 bg-brand-yellow/45 px-3 py-1.5 text-xs font-extrabold text-brand-charcoal">{mentor.organization}</span>
              <h3 className="mt-6 text-2xl font-extrabold text-brand-charcoal">{mentor.name}</h3>
              <p className="mt-2 text-sm font-extrabold text-brand-orange">{mentor.title}</p>
              <p className="mt-5 text-sm leading-7 text-brand-charcoal/70">{mentor.topic}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {mentor.focus.map((item) => (
                  <span key={item} className="rounded-xl bg-brand-offwhite px-3 py-1.5 text-xs font-semibold text-brand-charcoal/66">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="soft-card mt-8 rounded-lg bg-white p-6 text-center text-sm font-extrabold text-brand-charcoal/70">
          不提前包装“豪华导师阵容”。嘉宾网络会随着训练营和 Demo Day 的真实项目一起增长。
        </p>
      </div>
    </section>
  );
}
