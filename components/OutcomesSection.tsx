"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";
import { outcomeFilters, outcomes } from "@/src/data/outcomes";

type Filter = (typeof outcomeFilters)[number];

export function OutcomesSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(() => (filter === "All" ? outcomes : outcomes.filter((outcome) => outcome.track === filter)), [filter]);
  const [featured, ...rest] = visible;

  return (
    <section id="outcomes" className="bg-white px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <SectionHeader
            eyebrow="Proof of Work / Lab 成果展示"
            title="我们以输出为标准，而不是以参加活动为标准"
            description="soWHAT LAB 关注做出了哪些项目、工作流、Demo、Brief、展示材料和复盘。成果先用示例占位，后续替换真实项目链接。"
          />
          <div className="visual-frame relative aspect-[1.95] overflow-hidden rounded-lg p-2">
            <Image src="/generated/sowhat-v6-proof-wall.png" alt="Mascot organizing project demo cards into a proof of work wall" fill className="rounded-md object-cover" />
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" aria-label="Outcome filters">
          {outcomeFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-lg border px-4 py-2 text-sm font-extrabold transition ${
                filter === item ? "border-brand-charcoal bg-brand-charcoal text-white shadow-lift" : "border-brand-charcoal/12 bg-brand-offwhite text-brand-charcoal/72 hover:border-brand-charcoal/50 hover:bg-brand-yellow/45 hover:text-brand-charcoal"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {featured ? (
          <article className="soft-card mt-8 grid gap-6 rounded-lg bg-brand-offwhite p-6 lg:grid-cols-[1fr_0.72fr] lg:p-8">
            <OutcomeCard outcome={featured} featured />
            <div className="rounded-lg border border-brand-charcoal/10 bg-white/88 p-6">
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-orange">Featured proof</p>
              <p className="mt-4 text-3xl font-extrabold leading-tight text-brand-charcoal">从课程学习到可展示资产</p>
              <p className="mt-4 text-sm leading-7 text-brand-charcoal/68">
                每个案例都保留成果类型、参与小组和标签。我们不夸大结果，只把真实过程和可验证交付物整理清楚。
              </p>
              <div className="mt-6">
                <ButtonLink href={featured.href} tone="dark" icon="external">View Featured Case</ButtonLink>
              </div>
            </div>
          </article>
        ) : null}

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((outcome) => (
            <OutcomeCard key={outcome.title} outcome={outcome} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OutcomeCard({ outcome, featured = false }: { outcome: (typeof outcomes)[number]; featured?: boolean }) {
  return (
    <article className={`soft-card rounded-lg bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(30,31,35,0.09)] ${featured ? "min-h-full" : ""}`}>
      <div className="flex items-start justify-between gap-5">
        <span className="rounded-lg border border-brand-charcoal/10 bg-brand-yellow/35 px-3 py-1.5 text-xs font-extrabold text-brand-charcoal shadow-sm">{outcome.track}</span>
        <span className="h-3 w-3 rounded-full border border-brand-charcoal bg-brand-orange" />
      </div>
      <h3 className={`${featured ? "text-3xl" : "text-2xl"} mt-6 font-extrabold leading-tight text-brand-charcoal`}>{outcome.title}</h3>
      <p className="mt-4 text-sm leading-7 text-brand-charcoal/72">{outcome.description}</p>
      <div className="mt-6 space-y-3 border-t border-brand-charcoal/10 pt-5 text-sm">
        <p>
          <span className="font-extrabold text-brand-charcoal">Output: </span>
          <span className="text-brand-charcoal/70">{outcome.outputType}</span>
        </p>
        <p>
          <span className="font-extrabold text-brand-charcoal">Team: </span>
          <span className="text-brand-charcoal/70">{outcome.team}</span>
        </p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {outcome.tags.map((tag) => (
          <span key={tag} className="rounded-lg bg-brand-offwhite px-3 py-1.5 text-xs font-semibold text-brand-charcoal/66">
            {tag}
          </span>
        ))}
      </div>
      {!featured ? (
        <a href={outcome.href} className="mt-6 inline-flex rounded-lg bg-brand-charcoal px-4 py-2.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5">
          View Case
        </a>
      ) : null}
    </article>
  );
}
