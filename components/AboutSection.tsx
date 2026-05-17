import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";

export function AboutSection() {
  return (
    <section id="about" className="bg-brand-offwhite px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="visual-frame notebook-grid relative rounded-lg p-4 md:p-5">
          <div className="absolute -left-3 top-8 h-10 w-24 -rotate-6 rounded-sm bg-brand-mint/45" />
          <div className="absolute -right-3 bottom-14 h-10 w-28 rotate-6 rounded-sm bg-brand-yellow/60" />
          <div className="relative aspect-[1.5] overflow-hidden rounded-lg bg-white">
            <Image src="/generated/sowhat-v6-about-what.png" alt="Mascot connecting student AI projects, community, opportunities, and partners" fill className="object-cover" />
          </div>
          <div className="relative mt-5 grid gap-3 sm:grid-cols-3">
            {["Learn smarter", "Build real projects", "Show proof"].map((item) => (
              <p key={item} className="rounded-lg border border-brand-charcoal/12 bg-white/90 px-3 py-2 text-center text-sm font-extrabold text-brand-charcoal shadow-sm">
                {item}
              </p>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader eyebrow="About soWHAT LAB / 关于我们" title="不是普通 AI 社群，是把想法推到交付的学生实战网络" />
          <div className="mt-8 space-y-5 text-base leading-8 text-brand-charcoal/76 md:text-lg">
            <p>soWHAT LAB V1 关注一件很具体的事：让大学生在真实项目里练 AI 能力。不是只听分享、收藏工具、转发资讯，而是把一个模糊 idea 拆成计划，做出 MVP，再讲清楚结果。</p>
            <p>我们持续提供 AI 前沿动态、Agent 工具更新、竞赛和项目机会，也把嘉宾、导师、优秀学长学姐和高质量伙伴连接到训练营与 Demo Day 里。</p>
          </div>
          <div className="soft-card mt-8 rounded-lg p-6">
            <p className="text-xl font-extrabold leading-relaxed text-brand-charcoal">一句话：用 AI 做项目，拿信息差，链接高质量伙伴，并留下 Proof of Work。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
