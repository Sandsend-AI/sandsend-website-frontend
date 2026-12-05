"use client";

import { motion, useInView, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DunePattern } from "@/components/brand/DunePattern";
import { Reveal } from "@/components/fx/Reveal";
import { useContent } from "@/content/ContentProvider";

const CYCLE_MS = 3600;

export function Stack() {
  const { practices, stack } = useContent();
  const ref = useRef<HTMLElement>(null);
  const [practice, setPractice] = useState(practices[0].id);
  const [hover, setHover] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const inView = useInView(ref, { amount: 0.4 });
  const playing = inView && !held && hover === null;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      setPractice((v) => practices[(practices.findIndex((p) => p.id === v) + 1) % practices.length].id);
    }, CYCLE_MS);
    return () => clearTimeout(t);
  }, [practice, playing, practices]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const factor = useMotionValue(1);
  useEffect(() => {
    const mq = matchMedia("(max-width: 767px)");
    const on = () => factor.set(mq.matches ? 0.55 : 1);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [factor]);
  const spread = useTransform(scrollYProgress, [0.15, 0.5], [14, 46]);
  const gap = useTransform(() => spread.get() * factor.get());
  const spin = useTransform(scrollYProgress, [0, 1], [-52, -38]);

  const lit = new Set<number>(hover !== null ? [hover] : practices.find((p) => p.id === practice)!.layers);

  return (
    <section id="stack" ref={ref} className="relative flex flex-col justify-center overflow-hidden bg-ink py-20 md:py-24 lg:min-h-svh">
      <DunePattern tone="dark" className="opacity-30" />
      <div className="wrap relative grid grid-cols-12 items-center gap-x-8 gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <Reveal>
            <div className="label flex items-center gap-3 text-paper/50">
              <span className="h-px w-8 bg-gold" />
              {stack.label}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-6 text-[clamp(30px,3.4vw,52px)] font-medium leading-[1.12] tracking-[-0.03em] en:text-[clamp(28px,2.8vw,42px)]">
              {stack.title}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 max-w-lg text-[14px] leading-[1.85] text-paper/60">{stack.lede}</p>
          </Reveal>

          <Reveal delay={0.2} className="mt-7 flex flex-wrap gap-2">
            {practices.map((p) => {
              const on = practice === p.id;
              return (
                <button
                  key={p.id}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    setPractice(p.id);
                    setHeld(true);
                  }}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
                  onClick={() => setPractice(p.id)}
                  aria-pressed={on}
                  className={`relative flex items-center gap-2.5 overflow-hidden rounded-full border px-4 py-2 text-[13px] transition-all duration-500 ${
                    on ? "border-gold bg-gold text-ink" : "border-paper/20 text-paper/75 hover:border-paper/40"
                  }`}
                >
                  <span className={`label text-[10px] ${on ? "text-ink/70" : "text-gold"}`}>{p.index}</span>
                  {p.name}
                  {on && playing && (
                    <motion.span
                      key={practice}
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ink/35"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </Reveal>

          <ul className="mt-7 grid grid-cols-1 border-t border-paper/10 sm:grid-cols-2 sm:gap-x-8">
            {[...stack.layers].reverse().map((l) => {
              const i = stack.layers.indexOf(l);
              const on = lit.has(i);
              return (
                <li
                  key={l.code}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover(null)}
                  className={`grid grid-cols-[32px_1fr] gap-x-3 border-b border-paper/10 py-3 transition-opacity duration-500 ${
                    on ? "opacity-100" : "opacity-35"
                  }`}
                >
                  <span className={`label pt-1 text-[10px] transition-colors ${on ? "text-gold" : "text-paper/40"}`}>{l.code}</span>
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[15px] font-medium">{l.name}</span>
                      <span className="label text-[9px] text-paper/40">{l.alt}</span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-paper/55">{l.d}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="col-span-12 flex items-center justify-center lg:col-span-6">
          <div className="relative h-[420px] w-full max-w-[560px] md:h-[560px]">
            {/* Plates are flat siblings painted in DOM order, each carrying its own
                perspective, rather than children of one preserve-3d context: iOS
                WebKit mis-sorts the depth of backdrop-filtered layers in a 3D
                context and draws L1 over the plates above it. */}
            <div className="absolute left-1/2 top-[70%] h-0 w-0 md:top-[72%]">
              {stack.layers.map((l, i) => {
                const on = lit.has(i);
                return (
                  <Plate key={l.code} i={i} gap={gap} spin={spin} on={on} dim={!on} code={l.code} alt={l.alt} name={l.name} onHover={setHover} />
                );
              })}
            </div>
            <div className="label absolute bottom-0 left-0 text-[9px] text-paper/30">FIG. 04 — Sandsend operating stack, exploded view</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Vertical offset from the plates' pivot up to the centre of the figure, where
// the shared perspective origin used to sit (~18% of 460px, ~12% of 720px).
const VANISH = 84;

function Plate({
  i,
  gap,
  spin,
  on,
  dim,
  code,
  alt,
  name,
  onHover,
}: {
  i: number;
  gap: MotionValue<number>;
  spin: MotionValue<number>;
  on: boolean;
  dim: boolean;
  code: string;
  alt: string;
  name: string;
  onHover: (i: number | null) => void;
}) {
  const transform = useTransform(
    () =>
      `translateY(-${VANISH}px) perspective(2400px) translateY(${VANISH}px) ` +
      `rotateX(58deg) rotateZ(${spin.get()}deg) translateZ(${i * gap.get() * 1.6}px)`,
  );
  const size = "min(60vw, 300px)";
  return (
    <motion.div
      className="absolute"
      style={{ transform, width: size, height: size, left: `calc(${size} / -2)`, top: `calc(${size} / -2)` }}
      onPointerEnter={() => onHover(i)}
      onPointerLeave={() => onHover(null)}
    >
      <div
        className={`absolute inset-0 border transition-all duration-700 ${
          on
            ? "border-gold bg-gold/[0.16] shadow-[0_0_60px_-10px_rgba(194,162,107,.55)]"
            : dim
              ? "border-paper/10 bg-ink-deep/40"
              : "border-paper/25 bg-ink-deep/55"
        }`}
        style={{
          backgroundImage:
            "linear-gradient(rgba(250,248,244,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(250,248,244,.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          backdropFilter: "blur(2px)",
        }}
      />
      <div className={`absolute left-3 top-3 font-mono text-[10px] tracking-[0.2em] transition-colors duration-500 md:text-[11px] ${on ? "text-gold" : "text-paper/50"}`}>
        {code} · {alt.toUpperCase()}
      </div>
      <div className={`absolute bottom-3 right-4 text-[18px] font-medium transition-colors duration-500 md:text-[22px] ${on ? "text-paper" : "text-paper/40"}`}>
        {name}
      </div>
      <span
        className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
        style={{ animation: `stackpulse 2.4s ${i * 0.3}s ease-in-out infinite` }}
      />
      <style>{`@keyframes stackpulse{0%,100%{opacity:.15;box-shadow:0 0 0 0 rgba(194,162,107,0)}20%{opacity:1;box-shadow:0 0 0 10px rgba(194,162,107,.18)}}`}</style>
    </motion.div>
  );
}
