type Props = { size?: number; color?: string; subColor?: string };

export function Logo({ size = 32, color = "#2c361a", subColor }: Props) {
  return (
    <div className="flex items-center gap-3">
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="ankito-logo-grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#94a06b" />
            <stop offset="1" stopColor="#404d24" />
          </linearGradient>
        </defs>
        <path
          d="M 24 4 Q 8 14 12 30 Q 14 38 22 42 Q 36 38 40 22 Q 42 10 24 4 Z"
          fill="url(#ankito-logo-grad)"
          stroke={color}
          strokeWidth={1.4}
        />
        <path d="M 14 28 Q 24 20 38 18" stroke={color} strokeWidth={1.4} fill="none" strokeLinecap="round" />
        <path d="M 18 36 Q 24 30 32 28" stroke={color} strokeWidth={1.2} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M 18 16 Q 26 14 34 14" stroke={color} strokeWidth={1.2} fill="none" strokeLinecap="round" opacity={0.7} />
      </svg>
      <div style={{ lineHeight: 1.05 }}>
        <div
          className="font-display font-semibold tracking-wide"
          style={{ fontSize: 22, color }}
        >
          Ankito
        </div>
        <div
          className="font-bn"
          style={{ fontSize: 13, color: subColor ?? color, opacity: 0.85, marginTop: 1 }}
        >
          অঙ্কিত
        </div>
      </div>
    </div>
  );
}
