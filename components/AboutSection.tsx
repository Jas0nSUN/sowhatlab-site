import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";

export function AboutSection() {
  return (
    <section id="about" className="bg-brand-offwhite px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative">
          <div className="absolute inset-8 rounded-[44px] bg-brand-yellow/30 blur-2xl" />
          <div className="relative rounded-[32px] border border-brand-charcoal/10 bg-white p-10 shadow-soft">
            <Image src="/brand/sowhat_icon_cutout.png" alt="soWHAT LAB mascot" width={365} height={245} className="mx-auto h-auto w-full max-w-[330px]" />
            <div className="mt-8 rounded-3xl bg-brand-charcoal p-6 text-white">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-yellow">Core belief</p>
              <p className="mt-3 text-2xl font-black leading-snug">Learn smarter with AI. Build more from what you learn.</p>
            </div>
          </div>
        </div>

        <div>
          <SectionHeader eyebrow="About soWHAT LAB / 关于我们" title="一个面向大学生的 Human-AI Augmentation and Training 组织" />
          <div className="mt-8 space-y-5 text-base leading-8 text-brand-charcoal/76 md:text-lg">
            <p>我们关注的不只是“如何使用 AI”，而是如何让学生真正借助 AI 提升学习效率、科研能力、项目能力、表达能力和未来竞争力。</p>
            <p>在传统大学教育尚未完全适应 AI 时代之前，soWHAT LAB 希望以学生自组织的方式，建立一个跨专业、跨年级、跨学校的 AI 学习与实践网络。</p>
          </div>
          <div className="mt-8 rounded-[28px] border-l-8 border-brand-orange bg-white p-6 shadow-sm">
            <p className="text-xl font-black leading-relaxed text-brand-charcoal">我们不是 AI 科普社群，而是 AI 时代的学生生产力训练营。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
