import { BRAND } from "@/lib/brand";

/** 33 ticks around a dial — one per course day. The first third is lit: the logo shows progress. */
const TICKS = Array.from({ length: 33 }, (_, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 33;
  const [r1, r2] = i === 0 ? [34, 46] : [38, 45];
  const p = (r: number) => [+(50 + r * Math.cos(a)).toFixed(2), +(50 + r * Math.sin(a)).toFixed(2)];
  const [x1, y1] = p(r1);
  const [x2, y2] = p(r2);
  return { x1, y1, x2, y2, lit: i < 11, first: i === 0 };
});

export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className={className}>
      {TICKS.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.lit ? "var(--accent)" : "currentColor"}
          strokeWidth={t.first ? 5 : 3.6}
          strokeLinecap="round"
        />
      ))}
      <text x="50" y="61" textAnchor="middle" fontWeight="800" fontSize="31" letterSpacing="-1.5" fill="currentColor" style={{ fontFamily: "inherit" }}>
        33
      </text>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-ink ${className}`} aria-label={BRAND.name}>
      <LogoMark size={32} />
      <span aria-hidden className="text-[1.3rem] font-bold leading-none tracking-[-0.03em] text-accent">
        English
      </span>
    </span>
  );
}
