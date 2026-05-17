import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Icon } from "@/components/Icon";

export function HeroSection() {
  return (
    <section id="hero" className="motif-field relative bg-[#fffdf6] px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative z-10">
          <div className="mb-6 flex flex-wrap gap-2">
            {[
              { badge: "Student-Organized", icon: "users" },
              { badge: "Human-AI Training", icon: "spark" },
              { badge: "sowhatlab.com", icon: "globe" }
            ].map(({ badge, icon }) => (
              <span key={badge} className="inline-flex items-center gap-2 rounded-lg border border-brand-charcoal/15 bg-white/88 px-3 py-2 text-xs font-extrabold text-brand-charcoal shadow-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-yellow/55">
                  <Icon name={icon as "users" | "spark" | "globe"} className="h-3.5 w-3.5" />
                </span>
                {badge}
              </span>
            ))}
          </div>

          <h1 className="max-w-3xl font-display text-[2rem] font-extrabold leading-[1.14] text-brand-charcoal sm:text-[2.35rem] md:text-5xl lg:text-[4rem]">
            <span className="block">AI 都这么强了，</span>
            <span className="block text-brand-orange">那咋了？</span>
            <span className="block">关键是你能不能</span>
            <span className="block">做出点东西。</span>
          </h1>
          <div className="relative my-6 h-56 overflow-hidden rounded-[1.5rem] lg:hidden">
            <Image
              src="/generated/sowhat-v6-hero-bg.png"
              alt="Mascot working at a student AI project desk with cards and connectors"
              fill
              priority
              className="scale-110 object-cover"
            />
          </div>
          <p className="mt-6 max-w-2xl text-lg font-extrabold leading-snug text-brand-charcoal md:text-xl">
            Human-AI Augmentation and Training for Students
          </p>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-8 text-brand-charcoal/68 md:text-[1.04rem]">
            soWHAT LAB 是一个大学生 AI 实战社群，帮助学生用 AI 做项目、拿信息差、链接高质量伙伴。第一期核心产品是 7 天 5 节课 AI 项目落地训练营。
          </p>

          <div className="soft-card mt-7 grid max-w-xl grid-cols-3 overflow-hidden rounded-lg text-center">
            {[
              ["7 Days", "完整推进"],
              ["5 Lessons", "边学边做"],
              ["Demo Day", "公开展示"]
            ].map(([en, cn], index) => (
              <div key={en} className={`p-3 ${index === 1 ? "border-x border-brand-charcoal/10 bg-brand-yellow/26" : ""}`}>
                <p className="whitespace-nowrap font-display text-[0.94rem] font-extrabold text-brand-charcoal sm:text-lg">{en}</p>
                <p className="mt-1 text-xs font-bold text-brand-charcoal/58">{cn}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#programs" icon="book">报名 AI 实战训练营</ButtonLink>
            <ButtonLink href="#outcomes" icon="chart" tone="secondary">查看 Lab 成果</ButtonLink>
          </div>

          <p className="mt-5 inline-flex rounded-lg border border-brand-charcoal/12 bg-brand-yellow/45 px-4 py-2 text-sm font-extrabold text-brand-charcoal shadow-sm">
            “那咋了？”不是摆烂，是做出来再说。
          </p>
        </div>

        <div className="relative mx-auto hidden min-h-[360px] w-full max-w-[620px] md:min-h-[430px] lg:block lg:min-h-[520px]">
          <div className="absolute inset-x-0 top-5 h-[86%] overflow-hidden rounded-[2rem] opacity-95 [mask-image:radial-gradient(ellipse_at_center,black_54%,rgba(0,0,0,0.78)_72%,transparent_92%)]">
            <Image
              src="/generated/sowhat-v6-hero-bg.png"
              alt="Mascot working at a student AI project desk with cards and connectors"
              fill
              priority
              className="scale-105 object-cover"
            />
          </div>
          <span className="washi absolute left-12 top-3 h-7 w-24 rotate-[-6deg] rounded-sm opacity-70" />
          <span className="washi absolute bottom-20 right-12 h-7 w-20 rotate-6 rounded-sm opacity-70" />
        </div>
      </div>
    </section>
  );
}
