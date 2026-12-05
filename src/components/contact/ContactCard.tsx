"use client";

import { AnimatePresence, motion } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { useContent } from "@/content/ContentProvider";
import { contactCard, mailto } from "@/content/site";

const OpenCard = createContext<() => void>(() => {});

export const useContactCard = () => useContext(OpenCard);

/** The printed card's foot contour (booklet/namecard-haven.html), on a 90 × 54 mm
 *  trim with 3 mm of bleed: every length on the card below is in cqw, where
 *  1 mm = 100 / 90 cqw, so the screen card keeps the print proportions. */
const DUNE =
  "M-160,20.7 c53.3,0 106.7,-15 160,-15 c53.3,0 106.7,15 160,15 c53.3,0 106.7,-15 160,-15 c53.3,0 106.7,15 160,15 c53.3,0 106.7,-15 160,-15 c53.3,0 106.7,15 160,15 c53.3,0 106.7,-15 160,-15 c53.3,0 106.7,15 160,15";

export function ContactCardProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  return (
    <OpenCard.Provider value={show}>
      {children}
      <AnimatePresence>{open && <CardDialog onClose={close} />}</AnimatePresence>
    </OpenCard.Provider>
  );
}

function CardDialog({ onClose }: { onClose: () => void }) {
  const { ui } = useContent();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    window.__lenis?.stop();
    root.style.overflow = "hidden";
    ref.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("keydown", esc);
      root.style.overflow = overflow;
      window.__lenis?.start();
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex items-center justify-center overscroll-contain bg-ink-deep/80 px-[var(--gutter)] backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={ui.card.aria}
        tabIndex={-1}
        className="flex w-full max-w-[520px] flex-col items-center outline-none"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.card.close}
          className="mb-4 flex h-10 w-10 items-center justify-center self-end rounded-full border border-paper/20 text-paper/70 transition-colors hover:border-gold hover:text-gold"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>

        <div className="@container relative aspect-[90/54] w-full overflow-hidden rounded-[4px] bg-paper text-ink shadow-[0_40px_90px_-24px_rgba(0,0,0,.7)]">
          <Logo tone="light" className="absolute left-[7.78cqw] top-[6.67cqw] w-[25.9cqw]" />

          <div className="absolute left-[7.78cqw] top-[22.2cqw]">
            <div className="font-display text-[5.3cqw] uppercase leading-[1.24]">{contactCard.name}</div>
            <div className="mt-[2.44cqw] text-[2.5cqw] font-semibold text-gold">{contactCard.title}</div>
          </div>

          <div className="absolute bottom-[9.44cqw] left-[7.78cqw] text-[2.9cqw] leading-[1.85] text-ink-2">
            <a href={mailto(ui.mailSubject, ui.mailBody)} className="block text-ink underline-offset-[0.4em] hover:text-gold hover:underline">
              {contactCard.email}
            </a>
            <span className="block">{contactCard.web}</span>
          </div>

          <div className="absolute bottom-[9.44cqw] right-[7.78cqw]">
            <img src={contactCard.wechat} alt={ui.card.qr} className="block h-[22.96cqw] w-[22.96cqw]" />
            <span className="mt-[3.33cqw] block text-[2.2cqw] font-semibold uppercase text-gold">WeChat</span>
          </div>

          <svg
            viewBox="0 0 537.6 50.4"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-3.33cqw] left-[-3.33cqw] h-[10cqw] w-[106.67cqw]"
          >
            <path d={DUNE} fill="none" stroke="#C2A26B" strokeWidth="2.52" />
          </svg>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={contactCard.image}
            download="Sandsend-Haven.png"
            className="inline-flex h-12 items-center gap-3 rounded-full bg-gold px-7 text-[15px] font-medium text-ink transition-colors duration-500 hover:bg-paper"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M8 2v9M4 7l4 4 4-4M3 14h10" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            {ui.card.save}
          </a>
          <a
            href={mailto(ui.mailSubject, ui.mailBody)}
            className="inline-flex h-12 items-center gap-3 rounded-full border border-paper/25 px-7 text-[15px] font-medium text-paper transition-colors duration-500 hover:border-gold hover:text-gold"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M2 3.5h12v9H2zM2 4l6 5 6-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            {ui.card.mail}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
