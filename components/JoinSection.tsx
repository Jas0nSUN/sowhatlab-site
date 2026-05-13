import { SectionHeader } from "@/components/SectionHeader";

const paths = [
  {
    title: "Apply as Member",
    cn: "申请成为成员",
    body: "适合希望系统学习 AI、提升课程学习效率、参与项目实践的学生。",
    href: "https://forms.gle/replace-member-application"
  },
  {
    title: "Partner with Us",
    cn: "合作共创",
    body: "适合希望与 soWHAT LAB 共创课程、项目、竞赛或校园 AI 活动的组织。",
    href: "https://forms.gle/replace-partner-form"
  },
  {
    title: "Become a Mentor",
    cn: "成为导师",
    body: "适合愿意分享 AI、科研、出国、竞赛、产品、职业经验的老师、学长学姐和行业从业者。",
    href: "https://forms.gle/replace-mentor-form"
  }
];

export function JoinSection() {
  return (
    <section id="join" className="bg-brand-offwhite px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Join soWHAT LAB / 加入我们"
          title="一起把 AI 变成学生真正能用的生产力"
          description="无论你是想加入项目、共创活动，还是提供经验反馈，我们都希望连接认真做事的人。"
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {paths.map((path) => (
            <article key={path.title} className="rounded-[32px] border border-brand-charcoal/10 bg-white p-7 text-center shadow-sm">
              <h3 className="text-2xl font-black text-brand-charcoal">{path.title}</h3>
              <p className="mt-2 font-black text-brand-orange">{path.cn}</p>
              <p className="mt-5 min-h-24 text-sm leading-7 text-brand-charcoal/70">{path.body}</p>
              <a href={path.href} className="mt-6 inline-flex rounded-full bg-brand-yellow px-5 py-3 text-sm font-black text-brand-charcoal shadow-sm transition hover:-translate-y-0.5">
                Open Form
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-[32px] bg-brand-charcoal p-7 text-center text-white shadow-soft">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-yellow">Contact</p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 text-lg font-black md:flex-row">
            <a href="mailto:hello@sowhatlab.com" className="hover:text-brand-yellow">hello@sowhatlab.com</a>
            <span className="hidden text-white/30 md:inline">/</span>
            <a href="mailto:join@sowhatlab.com" className="hover:text-brand-yellow">join@sowhatlab.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}
