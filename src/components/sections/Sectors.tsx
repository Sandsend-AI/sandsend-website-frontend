"use client";

import { Reveal } from "@/components/fx/Reveal";
import { useContent } from "@/content/ContentProvider";

export function Sectors() {
  const { sectors } = useContent();

  return (
    <section id="sectors" className="relative flex flex-col justify-center bg-ink py-20 md:py-24 lg:min-h-svh">
      <div className="wrap relative">
        <div className="grid grid-cols-12 items-end gap-y-6">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <div className="label flex items-center gap-3 text-paper/50">
                <span className="h-px w-8 bg-gold" />
                {sectors.label}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="h-section text-balance mt-8">{sectors.title}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="text-[15px] leading-[1.9] text-paper/60">{sectors.lede}</p>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-1 border-t border-paper/10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {sectors.list.map((s, i) => (
            <Reveal
              key={s.name}
              delay={i * 0.06}
              as="li"
              className="group relative border-b border-paper/10 py-8 sm:px-5 lg:border-b-0 lg:px-6 lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
            >
              <span className="absolute left-0 top-[-1px] h-px w-0 bg-gold transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:w-full" />
              <div className="flex items-baseline justify-between gap-3">
                <span className="label text-[10px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="label text-[10px] text-paper/30">{s.alt}</span>
              </div>
              <h3 className="mt-6 text-[clamp(24px,2.2vw,34px)] font-medium leading-tight tracking-[-0.02em]">{s.name}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-paper/45">{s.sub}</p>
              <div className="label mt-6 text-[10px] text-paper/35">{sectors.cases}</div>
              <ul className="mt-3 space-y-2">
                {s.cases.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-[13.5px] text-paper/75">
                    <span className="h-px w-3 shrink-0 bg-gold/70 transition-all duration-500 group-hover:w-5" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
