import { SectionHeader } from "@/components/SectionHeader";
import { programs } from "@/src/data/programs";

export function ProgramsSection() {
  return (
    <section id="programs" className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Programs / 我们如何训练" title="把 AI 能力放进真实学习和项目节奏里" />

        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {programs.map((program, index) => (
            <article key={program.title} className="rounded-[30px] border border-brand-charcoal/10 bg-brand-offwhite p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-yellow text-sm font-black text-brand-charcoal">{index + 1}</span>
                <span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-brand-charcoal/70 shadow-sm">{program.duration}</span>
              </div>
              <h3 className="mt-7 text-2xl font-black leading-tight text-brand-charcoal">{program.title}</h3>
              <p className="mt-4 min-h-20 text-sm leading-7 text-brand-charcoal/70">{program.description}</p>
              <div className="mt-6 border-t border-brand-charcoal/10 pt-5">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-brand-orange">Outputs</p>
                <ul className="mt-3 space-y-2">
                  {program.outputs.map((output) => (
                    <li key={output} className="flex gap-2 text-sm font-bold text-brand-charcoal/76">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-orange" />
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
