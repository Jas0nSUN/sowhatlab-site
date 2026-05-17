import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { accentDots } from "@/src/lib/styles";

const offerings = [
  {
    title: "AI 能力训练",
    body: "用 7 天项目节奏训练 AI Agent 协作、任务拆解、上下文管理、迭代交付和展示表达。",
    items: ["Codex", "AI Coding Agent", "Project Rhythm"],
    accent: "yellow"
  },
  {
    title: "AI 项目落地",
    body: "从 idea、用户、痛点和 MVP 出发，做出网页、原型、报告、工作流或可以演示的 Demo。",
    items: ["MVP", "Demo", "Delivery"],
    accent: "mint"
  },
  {
    title: "信息差系统",
    body: "持续整理 AI Frontier、Agent Update、Competition Radar，把资讯翻译成学生能做的项目机会。",
    items: ["Frontier Radar", "Agent Update", "Competition"],
    accent: "sky"
  },
  {
    title: "高质量伙伴网络",
    body: "连接愿意行动的同学、学长学姐、嘉宾和项目评审，让学习、组队、参赛和复盘更容易发生。",
    items: ["Peers", "Reviewers", "Guests"],
    accent: "orange"
  },
  {
    title: "成果展示",
    body: "用 Demo Day、项目展示页、成员作品集和 Proof of Work，让每次训练都留下可验证成果。",
    items: ["Demo Day", "Portfolio", "Proof"],
    accent: "yellow"
  }
] as const;

const sprints = ["AI 数学建模", "AI 科研", "AI 实习", "AI 市场调研", "AI Agent 搭建", "AI 技术培训讲座"];

export function TracksSection() {
  return (
    <section id="tracks" className="bg-[#fffaf0] px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <SectionHeader
            eyebrow="What We Do / 我们提供什么"
            title="训练营是入口，社群是持续行动的场"
            description="soWHAT LAB V1 先把核心训练营跑扎实，再围绕信息差、伙伴网络、专项技能和成果展示形成长期社群。"
          />
          <div className="visual-frame relative aspect-[1.76] overflow-hidden rounded-lg p-2">
            <Image src="/generated/tracks-concept-v2.png" alt="soWHAT LAB v2 action map with mascot and project cards" fill className="rounded-md object-cover" />
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-5">
          {offerings.map((item, index) => (
            <article key={item.title} className="soft-card rounded-lg p-5 transition hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(30,31,35,0.09)]">
              <span className={`mb-5 inline-block h-3 w-12 rounded-full ${accentDots[item.accent]}`} />
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-orange">What 0{index + 1}</p>
              <h3 className="mt-3 text-xl font-extrabold leading-tight text-brand-charcoal">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-brand-charcoal/70">{item.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.items.map((tag) => (
                  <span key={tag} className="rounded-lg bg-brand-offwhite px-3 py-1.5 text-xs font-semibold text-brand-charcoal/66">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-6 rounded-lg bg-brand-charcoal p-6 text-white shadow-[0_18px_42px_rgba(30,31,35,0.16)] lg:grid-cols-[0.48fr_1fr] lg:p-8">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-yellow">Skill Sprints</p>
            <h3 className="mt-3 text-3xl font-extrabold leading-tight">专项 AI 技能训练</h3>
            <p className="mt-4 text-sm leading-7 text-white/72">围绕更明确的目标开设短周期专项训练，可以独立招募，也可以作为训练营后的进阶路线。</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sprints.map((sprint) => (
              <p key={sprint} className="rounded-lg border border-white/20 bg-white px-4 py-3 text-sm font-extrabold text-brand-charcoal shadow-sm">
                {sprint}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
