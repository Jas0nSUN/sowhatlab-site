import { SectionHeader } from "@/components/SectionHeader";

const pains = [
  {
    title: "AI 会用，但用不深",
    body: "会问几个问题不等于会做项目。真正需要训练的是任务拆解、上下文管理、迭代判断和交付意识。"
  },
  {
    title: "想做项目，但不知道怎么开始",
    body: "idea 很多，第一步很难。选题、用户、MVP、分工、工具环境和展示材料都需要有人带着走一遍。"
  },
  {
    title: "信息差太大",
    body: "Agent 工具、竞赛机会、项目方向和前沿动态更新太快，靠随机刷到很容易错过真正可用的机会。"
  },
  {
    title: "缺少高质量伙伴",
    body: "听过很多 AI 分享，但最后没有队友、没有复盘、没有展示场景，也就很难真的做出东西。"
  }
];

export function WhySection() {
  return (
    <section id="why" className="motif-field bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why soWHAT? / 为什么需要 soWHAT LAB？"
          title="大学生不缺 AI 热闹，缺的是从想法到交付的闭环"
          description="soWHAT LAB 把训练、信息差、人脉和成果沉淀放在同一套节奏里：先做出来，再讨论它到底怎么样。"
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-3 overflow-hidden rounded-lg border-2 border-brand-charcoal bg-white text-center shadow-[8px_8px_0_rgba(30,31,35,0.10)]">
          {["Define", "Build", "Demo"].map((step, index) => (
            <div key={step} className={`p-4 ${index === 1 ? "border-x-2 border-brand-charcoal bg-brand-mint/20" : ""}`}>
              <p className="font-extrabold text-brand-charcoal">{step}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-orange">{["问题定义", "项目落地", "展示评价"][index]}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pains.map((pain, index) => (
            <article key={pain.title} className="group rounded-lg border-2 border-brand-charcoal bg-brand-offwhite p-6 shadow-[6px_6px_0_rgba(30,31,35,0.09)] transition hover:-translate-y-1 hover:shadow-[9px_9px_0_rgba(30,31,35,0.12)]">
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-lg border-2 border-brand-charcoal bg-brand-yellow text-lg font-extrabold text-brand-charcoal">{index + 1}</div>
              <h3 className="text-xl font-extrabold text-brand-charcoal">{pain.title}</h3>
              <p className="mt-4 text-sm leading-7 text-brand-charcoal/70">{pain.body}</p>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-3xl rounded-lg border-2 border-brand-charcoal bg-white px-6 py-5 text-center text-xl font-extrabold leading-relaxed text-brand-charcoal shadow-[7px_7px_0_rgba(115,214,182,0.28)]">
          AI 都这么强了，那咋了？关键是你能不能把它变成自己的项目、作品、工作流和表达。
        </p>
      </div>
    </section>
  );
}
