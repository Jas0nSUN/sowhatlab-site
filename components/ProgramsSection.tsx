import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";

const curriculum = [
  {
    day: "Day 1 / Lesson 1",
    title: "项目立项与问题定义",
    goal: "从模糊 idea 出发，确定项目方向、目标用户、真实痛点和最终交付物。",
    output: "项目立项表、目标用户描述、MVP 目标、项目分工"
  },
  {
    day: "Day 2 / Lesson 2",
    title: "AI Agent 工具链与项目计划",
    goal: "学习如何用 AI Coding Agent 和 Agent 工具链，把项目拆成可执行任务。",
    output: "任务拆解、Agent 使用流程、7 天执行计划、工具环境配置"
  },
  {
    day: "Day 3 / Lesson 3",
    title: "项目落地实战",
    goal: "进入真实构建阶段，用 AI Agent 辅助完成页面、代码、文档、调研、数据整理或项目原型。",
    output: "MVP 初版、核心功能 / 报告 / 原型、问题清单、迭代计划"
  },
  {
    day: "Day 4",
    title: "项目推进日",
    goal: "成员自主推进项目，小组同步进度，主理人或助教轻量答疑。",
    output: "中期进度记录、项目问题反馈、迭代版本"
  },
  {
    day: "Day 5 / Lesson 4",
    title: "成果交付与项目包装",
    goal: "把做出来的东西整理成可展示成果，包括项目说明、展示页面、演示视频、PPT 和个人贡献描述。",
    output: "项目展示页、交付文档、Demo 截图 / 视频、个人贡献说明"
  },
  {
    day: "Day 6 / Lesson 5",
    title: "项目展示、表达与评价",
    goal: "训练每组讲清楚为什么做、怎么做、AI 怎么参与、结果是什么、下一步如何迭代。",
    output: "展示 PPT、3 分钟讲述稿、项目评价表、答辩问题清单"
  },
  {
    day: "Day 7",
    title: "Demo Day 最终展示",
    goal: "所有项目最终展示，由成员、嘉宾或导师共同评价，优秀项目进入成果展示库。",
    output: "Demo Day 展示、评价结果、Proof of Work 入库、后续孵化建议"
  }
];

const buildOutputs = ["一个真实 AI 项目", "一份项目立项书", "一套 AI Agent 使用流程", "一个 MVP / Demo", "一份最终展示材料", "一份项目评价与复盘"];

const toolchain = ["Codex", "Claude Code 类 AI Coding Agent", "AI Agent 工具链", "Cursor / VS Code", "GitHub", "Figma", "Notion / 飞书", "Perplexity / NotebookLM"];

const briefs = [
  {
    title: "AI Frontier Radar",
    body: "关注模型、产品、研究和应用趋势，不做简单转发，而是判断适合转化成什么学生项目。"
  },
  {
    title: "Agent Update",
    body: "整理 AI Agent 工具链更新，回答发生了什么、为什么重要、适合谁、下一步怎么试。"
  },
  {
    title: "Competition Radar",
    body: "追踪竞赛信息和项目机会，帮助成员更快找到可以组队、参赛、展示的切入口。"
  }
];

export function ProgramsSection() {
  return (
    <section id="programs" className="motif-field bg-white px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_0.72fr] lg:items-end">
          <SectionHeader
            eyebrow="Core Program / 核心产品"
            title="7 天 5 节课 AI 项目落地训练营"
            description="不是听完就散的分享会，而是完整经历项目立项、计划、落地、交付、展示和评价。"
          />
          <div className="soft-card hidden rounded-lg bg-white/88 p-5 lg:block">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-orange">Bootcamp rhythm</p>
            <div className="mt-4 grid grid-cols-3 overflow-hidden rounded-lg border border-brand-charcoal/12 bg-brand-offwhite text-center">
              {[
                ["7", "Days"],
                ["5", "Lessons"],
                ["1", "Demo"]
              ].map(([num, label], index) => (
                <div key={label} className={`px-4 py-5 ${index === 1 ? "border-x border-brand-charcoal/10 bg-brand-mint/35" : ""}`}>
                  <p className="font-display text-4xl font-extrabold leading-none text-brand-charcoal">{num}</p>
                  <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-charcoal/58">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-brand-charcoal/10 bg-brand-yellow/35 px-4 py-3 text-sm font-extrabold text-brand-charcoal">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" />
              从 idea 到 Proof of Work，一周跑完闭环。
            </div>
          </div>
        </div>

        <div id="bootcamp" className="mt-12 rounded-lg bg-brand-yellow p-5 shadow-[0_18px_40px_rgba(255,154,31,0.18)] md:p-7">
          <div className="grid gap-6 lg:grid-cols-[0.72fr_0.28fr] lg:items-center">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-charcoal/62">Training Format</p>
              <h3 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-brand-charcoal md:text-4xl">7 天 / 5 节课 / 1 个项目 / 1 场 Demo Day</h3>
              <p className="mt-5 max-w-3xl text-base font-bold leading-8 text-brand-charcoal/75">目标很直接：让学生在 7 天内从一个想法推进到可展示成果，并能讲清楚 AI 在项目里到底如何参与。</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#join" icon="external">申请训练营</ButtonLink>
                <ButtonLink href="#outcomes" icon="chart" tone="secondary">看成果类型</ButtonLink>
              </div>
            </div>

            <div className="hidden rounded-lg border border-brand-charcoal/10 bg-white/72 p-4 shadow-[0_12px_26px_rgba(30,31,35,0.08)] lg:block">
              <div className="rounded-lg bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-orange">Project loop</p>
                <div className="mt-4 space-y-3">
                  {["立项", "计划", "落地", "展示"].map((item, index) => (
                    <div key={item} className="flex items-center gap-3 rounded-lg border border-brand-charcoal/10 bg-brand-offwhite px-3 py-2 text-sm font-extrabold text-brand-charcoal">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-yellow text-xs">{index + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-4">
            {["Idea", "Plan", "Build", "Show"].map((item) => (
              <span key={item} className="rounded-lg border border-brand-charcoal/10 bg-white/72 px-4 py-3 text-center text-sm font-extrabold text-brand-charcoal shadow-[0_10px_24px_rgba(30,31,35,0.05)]">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div id="curriculum" className="mt-8 grid gap-3">
          {curriculum.map((item, index) => (
            <article key={item.day} className="soft-card grid gap-4 rounded-lg p-5 md:grid-cols-[180px_1fr_0.9fr] md:items-start">
              <div>
                <span className={`inline-flex rounded-lg border border-brand-charcoal/14 px-3 py-2 text-xs font-extrabold text-brand-charcoal ${index === 6 ? "bg-brand-orange/60" : "bg-white"}`}>
                  {item.day}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-brand-charcoal">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-brand-charcoal/70">{item.goal}</p>
              </div>
              <div className="rounded-lg border border-brand-charcoal/10 bg-white/84 px-4 py-3">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-orange">Output</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-brand-charcoal/72">{item.output}</p>
              </div>
            </article>
          ))}
        </div>

        <div id="toolchain" className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="soft-card rounded-lg p-7">
            <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-orange">What You Will Build</p>
            <h3 className="mt-3 text-3xl font-extrabold text-brand-charcoal">最后不靠“参加过”，靠拿得出来的交付物</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {buildOutputs.map((output) => (
                <p key={output} className="rounded-lg border border-brand-charcoal/12 bg-brand-offwhite px-4 py-3 text-sm font-extrabold text-brand-charcoal">
                  {output}
                </p>
              ))}
            </div>
          </div>

          <div className="visual-frame relative min-h-[320px] overflow-hidden rounded-lg p-2">
            <Image src="/generated/sowhat-v6-toolchain.png" alt="Mascot building an AI Agent toolchain from idea cards to demo cards" fill className="rounded-md object-cover" />
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-lg bg-brand-charcoal p-7 text-white shadow-[0_18px_42px_rgba(30,31,35,0.16)]">
            <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-yellow">AI Agent Toolchain</p>
            <h3 className="mt-3 text-3xl font-extrabold">训练营使用合规的 AI Agent 实战环境</h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {toolchain.map((tool) => (
                <span key={tool} className="rounded-lg border border-white/15 bg-white px-3 py-2 text-xs font-extrabold text-brand-charcoal">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="soft-card rounded-lg bg-brand-offwhite p-7">
            <div className="relative mb-6 aspect-[1.78] overflow-hidden rounded-lg border border-brand-charcoal/10 bg-white">
              <Image src="/generated/sowhat-v6-intelligence.png" alt="Mascot turning intelligence briefs into project opportunity cards" fill className="object-cover" />
            </div>
            <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-orange">Intelligence Brief</p>
            <h3 className="mt-3 text-3xl font-extrabold text-brand-charcoal">信息差不是转发，是转化</h3>
            <div className="mt-6 grid gap-4">
              {briefs.map((brief) => (
                <article key={brief.title} className="rounded-lg border border-brand-charcoal/10 bg-white/86 p-4">
                  <h4 className="font-extrabold text-brand-charcoal">{brief.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-brand-charcoal/68">{brief.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
