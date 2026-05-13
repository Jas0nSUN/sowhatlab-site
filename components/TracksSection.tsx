import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { tracks } from "@/src/data/tracks";
import { accentDots, accentStyles } from "@/src/lib/styles";

export function TracksSection() {
  const [featured, ...rest] = tracks;

  return (
    <section id="tracks" className="bg-brand-offwhite px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Our Five Tracks / 五大业务线"
          title="从课内学习出发，延伸到科研、申请、竞赛和 AI 原生实践"
          description="soWHAT LAB 围绕大学生成长路径设计五大业务线，让每一次学习都更容易沉淀为可展示的结果。"
        />

        <article className="mt-12 grid overflow-hidden rounded-[36px] border border-brand-charcoal/10 bg-white shadow-soft lg:grid-cols-[1.08fr_0.92fr]">
          <div className="p-7 md:p-10">
            <span className="rounded-full bg-brand-yellow px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-brand-charcoal">Primary Track</span>
            <h3 className="mt-6 text-3xl font-black text-brand-charcoal md:text-4xl">{featured.title}</h3>
            <p className="mt-2 text-xl font-black text-brand-orange">{featured.titleCn}</p>
            <p className="mt-5 text-base leading-8 text-brand-charcoal/74">{featured.description}</p>
            <p className="mt-4 text-sm font-bold leading-7 text-brand-charcoal/64">{featured.audience}</p>
            <TrackLists coreItems={featured.coreItems} outputs={featured.outputs} />
          </div>
          <div className="flex items-center justify-center bg-gradient-to-br from-brand-yellow/22 via-white to-brand-mint/18 p-8">
            <Image src={featured.image} alt={`${featured.title} illustration`} width={1200} height={900} className="h-auto w-full max-w-[560px]" />
          </div>
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((track) => (
            <article key={track.id} className={`rounded-[32px] border bg-white p-6 shadow-sm ${accentStyles[track.accent]}`}>
              <div className="grid gap-4 sm:grid-cols-[1fr_180px] sm:items-start">
                <div>
                  <span className={`mb-5 inline-block h-3 w-12 rounded-full ${accentDots[track.accent]}`} />
                  <h3 className="text-2xl font-black text-brand-charcoal">{track.title}</h3>
                  <p className="mt-1 font-black text-brand-orange">{track.titleCn}</p>
                  <p className="mt-4 text-sm leading-7 text-brand-charcoal/72">{track.description}</p>
                </div>
                <Image src={track.image} alt={`${track.title} illustration`} width={1200} height={900} className="mx-auto h-auto w-full max-w-[210px]" />
              </div>
              <TrackLists coreItems={track.coreItems} outputs={track.outputs} compact />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrackLists({ coreItems, outputs, compact = false }: { coreItems: string[]; outputs: string[]; compact?: boolean }) {
  return (
    <div className={`mt-7 grid gap-5 ${compact ? "" : "md:grid-cols-2"}`}>
      <div>
        <p className="text-xs font-black uppercase tracking-[0.14em] text-brand-charcoal/52">Core items</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {coreItems.map((item) => (
            <span key={item} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand-charcoal/72 shadow-sm">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs font-black uppercase tracking-[0.14em] text-brand-charcoal/52">Outputs</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {outputs.map((item) => (
            <span key={item} className="rounded-full bg-brand-charcoal px-3 py-1.5 text-xs font-bold text-white">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
