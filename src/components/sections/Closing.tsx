"use client";

import { useContactCard } from "@/components/contact/ContactCard";
import { CtaButton } from "@/components/fx/Magnetic";
import { LineReveal, Reveal } from "@/components/fx/Reveal";
import { SandParticles } from "@/components/fx/SandParticles";
import { useContent } from "@/content/ContentProvider";

export function Closing() {
  const { closing, ui } = useContent();
  const openCard = useContactCard();

  return (
    <section id="contact" className="relative min-h-[100svh] overflow-hidden bg-ink-deep">
      <div className="absolute inset-0">
        <SandParticles />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_15%_60%,rgba(6,15,29,.9),transparent_70%)] max-md:bg-[linear-gradient(to_bottom,transparent_30%,rgba(6,15,29,.85)_60%)]" />

      <div className="wrap relative flex min-h-[100svh] flex-col justify-end pb-16 pt-[min(52vh,440px)] md:justify-center md:py-32">
        <div className="max-w-2xl en:max-w-3xl">
          <Reveal>
            <div className="label flex items-center gap-3 text-paper/50">
              <span className="h-px w-8 bg-gold" />
              {closing.label}
            </div>
          </Reveal>
          <h2 className="mt-6 text-[clamp(34px,5vw,80px)] font-medium leading-[1.12] tracking-[-0.035em] md:mt-8 en:text-[clamp(32px,4.2vw,64px)] en:leading-[1.08]">
            <LineReveal
              lines={[
                ...closing.titleLines,
                <span key="accent" className="text-gold">
                  {closing.titleAccent}
                </span>,
              ]}
            />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-[15px] leading-[1.9] text-paper/60 md:mt-8 md:text-base">{closing.lede}</p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5 md:mt-10">
            <CtaButton onClick={openCard} cursor="Begin">
              {ui.cta}
            </CtaButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
