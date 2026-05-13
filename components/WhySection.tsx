import { SectionHeader } from "@/components/SectionHeader";

const pains = [
  {
    title: "课内学习成本高",
    body: "很多学生面对专业课、数学课、编程课和理论课时，缺少高效的理解、复习和答疑系统。"
  },
  {
    title: "AI 使用方式低效",
    body: "很多人只把 AI 当答案机器，而没有把它变成稳定的学习工作流和项目生产力系统。"
  },
  {
    title: "大学成果无法沉淀",
    body: "课程作业、小组展示、课程论文和大作业经常交完就结束，无法转化为可展示资产。"
  },
  {
    title: "未来发展需要项目证明",
    body: "保研、出国、竞赛和申请都越来越需要真实项目、研究经历和可验证成果。"
  }
];

export function WhySection() {
  return (
    <section id="why" className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why soWHAT? / 为什么需要 soWHAT LAB？"
          title="AI 时代，学生需要一套能把学习变成成果的系统"
          description="从听懂一门课，到做出一个项目，再到讲清楚自己的能力，中间缺的不是热情，而是可重复的工作流。"
          align="center"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pains.map((pain, index) => (
            <article key={pain.title} className="group rounded-[28px] border border-brand-charcoal/10 bg-brand-offwhite p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lift">
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow text-lg font-black text-brand-charcoal">{index + 1}</div>
              <h3 className="text-xl font-black text-brand-charcoal">{pain.title}</h3>
              <p className="mt-4 text-sm leading-7 text-brand-charcoal/70">{pain.body}</p>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-xl font-black leading-relaxed text-brand-charcoal">
          soWHAT LAB 的目标很明确：帮助学生用 AI 学会、做出、展示，并留下成果。
        </p>
      </div>
    </section>
  );
}
