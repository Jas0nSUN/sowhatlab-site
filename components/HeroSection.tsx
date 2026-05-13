import Image from "next/image";
import Link from "next/link";
import { NodeMotif, Sparkle } from "@/components/Decor";

export function HeroSection() {
  return (
    <section id="hero" className="relative isolate overflow-hidden bg-white px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_14%_18%,rgba(255,200,61,0.22),transparent_28%),radial-gradient(circle_at_84%_8%,rgba(115,214,182,0.18),transparent_26%),linear-gradient(180deg,#fff_0%,#fff9eb_100%)]" />
      <Sparkle className="left-[7%] top-28 opacity-70" />
      <NodeMotif className="right-[9%] top-24 opacity-70" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <div className="mb-7 flex flex-wrap gap-3">
            {["Student-Organized", "Human-AI Augmentation and Training", "sowhatlab.com"].map((badge) => (
              <span key={badge} className="rounded-full border border-brand-charcoal/10 bg-white px-4 py-2 text-xs font-black text-brand-charcoal shadow-sm">
                {badge}
              </span>
            ))}
          </div>

          <h1 className="text-balance font-display text-4xl font-black leading-[1.06] text-brand-charcoal md:text-6xl lg:text-7xl">
            先用 AI 学好课，
            <span className="mt-2 block text-brand-orange">再用 AI 把学到的东西做成成果。</span>
          </h1>
          <p className="mt-6 text-xl font-black text-brand-charcoal md:text-2xl">Human-AI Augmentation and Training for Students</p>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-8 text-brand-charcoal/72 md:text-lg">
            soWHAT LAB 是一个 AI 时代的学生生产力训练营。我们帮助大学生用 AI 系统学习课内知识，并将学习成果延伸为科研、出国申请、竞赛项目和 AI 原生实践。
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="#tracks" className="rounded-full bg-brand-yellow px-6 py-4 text-center text-sm font-black text-brand-charcoal shadow-lift transition hover:-translate-y-0.5">
              了解五大业务线
            </Link>
            <Link href="#outcomes" className="rounded-full border border-brand-charcoal/16 bg-white px-6 py-4 text-center text-sm font-black text-brand-charcoal shadow-sm transition hover:-translate-y-0.5">
              查看 Lab 成果
            </Link>
            <Link href="#join" className="rounded-full bg-brand-charcoal px-6 py-4 text-center text-sm font-black text-white shadow-lift transition hover:-translate-y-0.5">
              加入 soWHAT LAB
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[680px]">
          <div className="absolute inset-x-10 bottom-10 h-24 rounded-full bg-brand-yellow/30 blur-3xl" />
          <Image
            src="/generated/hero-mascot-lab.png"
            alt="soWHAT LAB mascot with study and AI project cards"
            width={1600}
            height={1200}
            priority
            className="relative h-auto w-full drop-shadow-[0_24px_34px_rgba(30,31,35,0.10)]"
          />
        </div>
      </div>
    </section>
  );
}
