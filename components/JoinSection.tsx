import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";

const paths = [
  {
    title: "Apply Bootcamp",
    cn: "报名 AI 实战训练营",
    body: "适合想在 7 天内完整经历一次 AI 项目从想法到展示全过程的学生。",
    href: "https://forms.gle/replace-member-application"
  },
  {
    title: "Join Community",
    cn: "加入社群",
    body: "适合想持续获取 AI 信息差、寻找伙伴、组队参赛、做项目和复盘的大学生。",
    href: "https://forms.gle/replace-partner-form"
  },
  {
    title: "Guest / Partner",
    cn: "成为嘉宾 / 合作方",
    body: "适合愿意提供项目反馈、经验分享、资源连接或共同发起 AI 实战活动的伙伴。",
    href: "https://forms.gle/replace-mentor-form"
  }
];

export function JoinSection() {
  return (
    <section id="join" className="motif-field bg-brand-offwhite px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_0.58fr] lg:items-center">
          <SectionHeader
            eyebrow="Join soWHAT LAB / 加入我们"
            title="别只围观 AI，来把一个项目做出来"
            description="三个入口：报名 AI 实战训练营、加入社群、成为嘉宾或合作方。我们希望连接认真行动、愿意输出的人。"
          />
          <div className="visual-frame relative aspect-[1.58] overflow-hidden rounded-lg p-2">
            <Image src="/generated/sowhat-v6-join.png" alt="Mascot inviting students into bootcamp, community, and partner paths" fill className="rounded-md object-cover" />
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {paths.map((path) => (
            <article key={path.title} className="soft-card rounded-lg bg-white p-7 text-center transition hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(30,31,35,0.09)]">
              <h3 className="text-2xl font-extrabold text-brand-charcoal">{path.title}</h3>
              <p className="mt-2 font-extrabold text-brand-orange">{path.cn}</p>
              <p className="mt-5 min-h-24 text-sm leading-7 text-brand-charcoal/70">{path.body}</p>
              <div className="mt-6 flex justify-center">
                <ButtonLink href={path.href} icon="external">Open Form</ButtonLink>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-lg bg-brand-charcoal p-7 text-center text-white shadow-[0_18px_42px_rgba(30,31,35,0.16)]">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-brand-yellow">Contact</p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 text-lg font-extrabold md:flex-row">
            <a href="mailto:hello@sowhatlab.com" className="hover:text-brand-yellow">hello@sowhatlab.com</a>
            <span className="hidden text-white/30 md:inline">/</span>
            <a href="mailto:join@sowhatlab.com" className="hover:text-brand-yellow">join@sowhatlab.com</a>
          </div>
          <p className="mt-4 text-sm font-bold text-white/62">WeChat / GitHub / Notion / 小红书入口即将补全</p>
        </div>
      </div>
    </section>
  );
}
