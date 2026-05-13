"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { outcomeFilters, outcomes } from "@/src/data/outcomes";

type Filter = (typeof outcomeFilters)[number];

export function OutcomesSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(() => (filter === "All" ? outcomes : outcomes.filter((outcome) => outcome.track === filter)), [filter]);

  return (
    <section id="outcomes" className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.55fr] lg:items-end">
          <SectionHeader
            eyebrow="Proof of Work / Lab 成果展示"
            title="把学习过程留下来，把项目结果展示出来"
            description="每一个成果都从真实课程、真实目标或真实项目出发。v1 使用 seed case data，后续可以直接在数据文件中替换为真实链接。"
          />
          <Image src="/generated/outcomes-proof-of-work.png" alt="soWHAT LAB proof of work collage" width={1400} height={1000} className="mx-auto h-auto w-full max-w-[460px]" />
        </div>

        <div className="mt-10 flex flex-wrap gap-2" aria-label="Outcome filters">
          {outcomeFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-black transition ${
                filter === item ? "bg-brand-charcoal text-white" : "bg-brand-offwhite text-brand-charcoal/72 hover:bg-brand-yellow/45 hover:text-brand-charcoal"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((outcome) => (
            <article key={outcome.title} className="rounded-[30px] border border-brand-charcoal/10 bg-brand-offwhite p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lift">
              <div className="flex items-start justify-between gap-5">
                <span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-brand-orange shadow-sm">{outcome.track}</span>
                <span className="h-3 w-3 rounded-full bg-brand-yellow" />
              </div>
              <h3 className="mt-6 text-2xl font-black leading-tight text-brand-charcoal">{outcome.title}</h3>
              <p className="mt-4 text-sm leading-7 text-brand-charcoal/72">{outcome.description}</p>
              <div className="mt-6 space-y-3 border-t border-brand-charcoal/10 pt-5 text-sm">
                <p>
                  <span className="font-black text-brand-charcoal">Output: </span>
                  <span className="text-brand-charcoal/70">{outcome.outputType}</span>
                </p>
                <p>
                  <span className="font-black text-brand-charcoal">Team: </span>
                  <span className="text-brand-charcoal/70">{outcome.team}</span>
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {outcome.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand-charcoal/66">
                    {tag}
                  </span>
                ))}
              </div>
              <a href={outcome.href} className="mt-6 inline-flex rounded-full bg-brand-charcoal px-4 py-2 text-sm font-black text-white transition hover:-translate-y-0.5">
                View Case
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
