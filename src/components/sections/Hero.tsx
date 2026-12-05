"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { DuneField } from "@/components/fx/DuneField";
import { useIntroDone } from "@/components/fx/intro";
import { CtaButton } from "@/components/fx/Magnetic";
import { LineReveal, Scramble } from "@/components/fx/Reveal";
import { ScrollCue } from "@/components/fx/ScrollCue";
import { useContactCard } from "@/components/contact/ContactCard";
import { useContent } from "@/content/ContentProvider";

export function Hero() {
  const { hero, ui } = useContent();
  const openCard = useContactCard();
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTitle = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden bg-ink-deep md:h-[100svh] md:min-h-[680px]">
      <motion.div className="absolute inset-0" style={{ scale }} data-cursor-hide>
        <DuneField />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_100%,rgba(6,15,29,.92)_0%,rgba(6,15,29,.55)_40%,transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-deep to-transparent" />
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-40" />

      <motion.div style={{ opacity: fade }} className="wrap relative z-10 flex min-h-[100svh] flex-col pb-28 pt-24 md:h-full md:min-h-0 md:pb-20 md:pt-32 xl:pb-8">
        <div className="label flex items-start justify-between text-paper/45">
          <div className="space-y-1.5">
            <div>
              <Scramble text="SANDSEND · SHANGHAI" play={ready} />
            </div>
            <div className="text-gold/80">
              <Scramble text={hero.eyebrow.toUpperCase()} play={ready} delay={0.25} />
            </div>
          </div>
        </div>

        <div className="my-auto grid grid-cols-12 items-end gap-y-8 pt-10 md:mb-0 md:mt-auto md:gap-y-10 md:pt-12">
          <motion.h1 style={{ y: yTitle }} className="h-hero col-span-12 lg:col-span-8">
            <LineReveal
              play={ready}
              delay={0.1}
              stagger={0.12}
              lines={[
                hero.titleLines[0],
                <>
                  {hero.titleLines[1]}
                  <span className="relative inline-block text-gold">
                    {hero.titleAccent}
                    <motion.span
                      className="absolute -bottom-[0.06em] left-0 h-[0.045em] w-full origin-left bg-gold"
                      initial={{ scaleX: 0 }}
                      animate={ready ? { scaleX: 1 } : undefined}
                      transition={{ delay: 1.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </span>
                  {hero.titleEnd}
                </>,
              ]}
            />
          </motion.h1>

          <motion.div
            className="col-span-12 lg:col-span-4 lg:pb-4 lg:pl-6"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.55, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-pretty max-w-md text-[15px] leading-[1.9] text-paper/70 md:text-base">{hero.lede}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4 md:mt-8">
              <CtaButton onClick={openCard} cursor="Begin">
                {ui.cta}
              </CtaButton>
              <a href="#practices" className="group label flex items-center gap-3 px-2 text-paper/60 transition-colors hover:text-paper">
                {hero.secondary}
                <span className="h-px w-8 bg-paper/40 transition-all duration-500 group-hover:w-12 group-hover:bg-gold" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-10 grid grid-cols-3 border-t border-paper/10 pt-5 md:mt-16"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ delay: 0.9, duration: 1.4 }}
        >
          {hero.stats.map((s, i) => (
            <div key={s.label} className={`pr-3 md:pr-4 ${i > 0 ? "border-l border-paper/10 pl-3 md:pl-8" : ""}`}>
              <div className="display flex items-baseline gap-1 text-[28px] text-paper md:text-5xl">
                {s.value}
                <span className="text-sm text-gold md:text-xl">{s.unit}</span>
              </div>
              <div className="mt-2 text-[11.5px] leading-relaxed text-paper/50 md:text-[13px]">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2 xl:bottom-8 xl:left-auto xl:right-[var(--gutter)] xl:translate-x-0"
      >
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 1.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <ScrollCue href="#sectors" label="Scroll" />
        </motion.div>
      </motion.div>
    </section>
  );
}
