/** One period of the namecard's foot contour, 320 units wide, taken trough-side
 *  so each stratum dips like a soft downward chevron. */
const DUNE = "M0,5.7 c53.3,0 106.7,15 160,15 c53.3,0 106.7,-15 160,-15";

/** Strata are 56 units apart; one extra above the window lets the group slide
 *  down by exactly one gap and loop without a seam. */
const STRATA = [-56, 0, 56, 112, 168];

export function ScrollCue({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      data-cursor={label}
      className={`flex flex-col items-center gap-3 text-paper/45 transition-colors duration-500 hover:text-paper ${className}`}
    >
      <span className="label text-[10px]">{label}</span>
      <svg viewBox="0 0 320 224" className="scroll-cue-strata h-7 w-10 text-gold" aria-hidden="true">
        <g>
          {STRATA.map((y) => (
            <path
              key={y}
              d={DUNE}
              transform={`translate(0 ${y})`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      </svg>
    </a>
  );
}
