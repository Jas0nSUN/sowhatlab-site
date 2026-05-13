import { SectionHeader } from "@/components/SectionHeader";
import { mentors } from "@/src/data/mentors";

export function MentorsSection() {
  return (
    <section id="mentors" className="bg-brand-offwhite px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Mentors & Guests / 特邀嘉宾与导师"
          title="把真实反馈带进学生项目"
          description="我们持续邀请高校教师、行业从业者、优秀学长学姐和 AI 实践者，为成员提供真实反馈和方向指导。"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {mentors.map((mentor) => (
            <article key={`${mentor.name}-${mentor.topic}`} className="rounded-[30px] border border-brand-charcoal/10 bg-white p-6 shadow-sm">
              <span className="rounded-full bg-brand-yellow/45 px-3 py-1.5 text-xs font-black text-brand-charcoal">{mentor.organization}</span>
              <h3 className="mt-6 text-2xl font-black text-brand-charcoal">{mentor.name}</h3>
              <p className="mt-2 text-sm font-black text-brand-orange">{mentor.title}</p>
              <p className="mt-5 text-sm leading-7 text-brand-charcoal/70">{mentor.topic}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {mentor.focus.map((item) => (
                  <span key={item} className="rounded-full bg-brand-offwhite px-3 py-1.5 text-xs font-bold text-brand-charcoal/66">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 rounded-[28px] border border-brand-charcoal/10 bg-white p-6 text-center text-sm font-black text-brand-charcoal/70 shadow-sm">
          Mentor network is growing. More guests will be announced soon.
        </p>
      </div>
    </section>
  );
}
