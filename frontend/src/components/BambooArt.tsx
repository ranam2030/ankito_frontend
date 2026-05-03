/* eslint-disable react/no-array-index-key */
// Hand-drawn SVG illustrations of bamboo products. Ported 1:1 from the design
// handoff. Each renders inside a 1:1 frame and scales to its container.

const stroke = "#3a3225";
const strokeSoft = "#6b5d44";

const SVG = ({ children, vb = "0 0 240 240" }: { children: React.ReactNode; vb?: string }) => (
  <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
    {children}
  </svg>
);

const Pole = ({ tone = "light" }: { tone?: "light" | "dark" }) => {
  const fill = tone === "dark" ? "#94a06b" : "#6f7e4a";
  const id = `pole-grad-${tone}`;
  return (
    <svg viewBox="0 0 80 600" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor={fill} stopOpacity="0.7" />
          <stop offset="0.5" stopColor={fill} stopOpacity="1" />
          <stop offset="1" stopColor={fill} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {[0, 110, 220, 330, 440, 550].map((y) => (
        <g key={y}>
          <rect x="20" y={y} width="40" height="100" fill={`url(#${id})`} />
          <ellipse cx="40" cy={y + 100} rx="22" ry="6" fill={fill} />
          <ellipse cx="40" cy={y + 100} rx="22" ry="6" fill="none" stroke="#404d24" strokeWidth="1.5" opacity="0.6" />
        </g>
      ))}
    </svg>
  );
};

const Basket = () => (
  <SVG>
    <defs>
      <pattern id="weave" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#d9c8a6" />
        <path d="M0 7 L14 7 M7 0 L7 14" stroke="#8a754f" strokeWidth="1.2" />
        <circle cx="7" cy="7" r="1.5" fill="#6b5a3c" />
      </pattern>
    </defs>
    <ellipse cx="120" cy="210" rx="78" ry="8" fill="#1c1810" opacity="0.10" />
    <path d="M 50 90 Q 50 200 120 205 Q 190 200 190 90 Z" fill="url(#weave)" stroke={stroke} strokeWidth="2" />
    <ellipse cx="120" cy="90" rx="70" ry="14" fill="#c4ad82" stroke={stroke} strokeWidth="2" />
    <ellipse cx="120" cy="90" rx="62" ry="10" fill="#a89169" />
    <path d="M 60 88 Q 120 30 180 88" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 64 88 Q 120 38 176 88" fill="none" stroke={strokeSoft} strokeWidth="1.5" />
    <line x1="60" y1="88" x2="60" y2="84" stroke={stroke} strokeWidth="3" />
    <line x1="180" y1="88" x2="180" y2="84" stroke={stroke} strokeWidth="3" />
  </SVG>
);

const Cup = () => (
  <SVG>
    <ellipse cx="120" cy="220" rx="60" ry="6" fill="#1c1810" opacity="0.10" />
    <defs>
      <linearGradient id="cupG" x1="0" x2="1">
        <stop offset="0" stopColor="#a89169" />
        <stop offset="0.4" stopColor="#d9c8a6" />
        <stop offset="1" stopColor="#8a754f" />
      </linearGradient>
    </defs>
    <path d="M 70 60 L 75 215 Q 120 222 165 215 L 170 60 Z" fill="url(#cupG)" stroke={stroke} strokeWidth="2" />
    <ellipse cx="120" cy="60" rx="50" ry="10" fill="#6b5a3c" stroke={stroke} strokeWidth="2" />
    <ellipse cx="120" cy="60" rx="44" ry="6" fill="#3a3225" />
    <ellipse cx="120" cy="115" rx="48" ry="4" fill="none" stroke={stroke} strokeWidth="1.5" />
    <ellipse cx="120" cy="170" rx="50" ry="5" fill="none" stroke={stroke} strokeWidth="1.5" />
    {[85, 100, 120, 140, 155].map((x, i) => (
      <line key={i} x1={x} y1="65" x2={x + 3} y2="210" stroke={strokeSoft} strokeWidth="0.8" opacity="0.5" />
    ))}
  </SVG>
);

const Lamp = () => (
  <SVG>
    <ellipse cx="120" cy="220" rx="62" ry="6" fill="#1c1810" opacity="0.10" />
    <circle cx="120" cy="120" r="80" fill="#fbf0d8" opacity="0.6" />
    <circle cx="120" cy="120" r="55" fill="#f5d68a" opacity="0.7" />
    <path d="M 60 80 Q 120 60 180 80 L 170 175 Q 120 195 70 175 Z" fill="#ede4cf" stroke={stroke} strokeWidth="2" opacity="0.92" />
    {[95, 115, 135, 155, 175].map((y, i) => (
      <path key={i} d={`M ${65 + i} ${y} Q 120 ${y + 5} ${175 - i} ${y}`} fill="none" stroke={stroke} strokeWidth="1.5" opacity="0.7" />
    ))}
    {[80, 100, 120, 140, 160].map((x, i) => (
      <line key={i} x1={x} y1="78" x2={x} y2="180" stroke="#8a754f" strokeWidth="2" />
    ))}
    <ellipse cx="120" cy="80" rx="60" ry="10" fill="#a89169" stroke={stroke} strokeWidth="2" />
    <ellipse cx="120" cy="180" rx="55" ry="10" fill="#a89169" stroke={stroke} strokeWidth="2" />
    <line x1="120" y1="80" x2="120" y2="30" stroke={stroke} strokeWidth="2" />
    <circle cx="120" cy="28" r="4" fill={stroke} />
  </SVG>
);

const Plate = () => (
  <SVG>
    <ellipse cx="120" cy="195" rx="98" ry="10" fill="#1c1810" opacity="0.10" />
    <ellipse cx="120" cy="125" rx="100" ry="55" fill="#a89169" stroke={stroke} strokeWidth="2" />
    <ellipse cx="120" cy="120" rx="78" ry="40" fill="#d9c8a6" stroke={stroke} strokeWidth="1.5" />
    {[8, 16, 24, 32].map((r, i) => (
      <ellipse key={i} cx="120" cy="120" rx={78 - r * 2} ry={40 - r} fill="none" stroke={strokeSoft} strokeWidth="0.8" opacity="0.45" />
    ))}
    <ellipse cx="120" cy="120" rx="6" ry="3" fill={stroke} />
  </SVG>
);

const Flute = () => (
  <SVG>
    <ellipse cx="120" cy="220" rx="50" ry="5" fill="#1c1810" opacity="0.10" />
    <defs>
      <linearGradient id="fluteG" x1="0" x2="1">
        <stop offset="0" stopColor="#8a754f" />
        <stop offset="0.5" stopColor="#c4ad82" />
        <stop offset="1" stopColor="#6b5a3c" />
      </linearGradient>
    </defs>
    <g transform="translate(120 120) rotate(-8) translate(-120 -120)">
      <rect x="92" y="35" width="56" height="180" rx="6" fill="url(#fluteG)" stroke={stroke} strokeWidth="2" />
      {[70, 110, 150, 190].map((y, i) => (
        <g key={i}>
          <ellipse cx="120" cy={y} rx="28" ry="4" fill="#6b5a3c" stroke={stroke} strokeWidth="1.5" />
          <ellipse cx="120" cy={y - 2} rx="28" ry="3" fill="#a89169" />
        </g>
      ))}
      {[80, 95, 130, 165, 180].map((y, i) => (
        <circle key={i} cx="120" cy={y} r="3" fill={stroke} />
      ))}
    </g>
  </SVG>
);

const Mat = () => (
  <SVG>
    <ellipse cx="120" cy="220" rx="80" ry="6" fill="#1c1810" opacity="0.08" />
    <rect x="40" y="35" width="160" height="170" rx="6" fill="#ede4cf" stroke={stroke} strokeWidth="2" />
    {Array.from({ length: 14 }).map((_, i) => (
      <g key={i}>
        <rect x="42" y={38 + i * 12} width="156" height="10" fill={i % 2 ? "#d9c8a6" : "#c4ad82"} stroke={strokeSoft} strokeWidth="0.6" />
        {Array.from({ length: 8 }).map((__, j) => (
          <line key={j} x1={42 + j * 22} y1={38 + i * 12} x2={42 + j * 22} y2={48 + i * 12} stroke={stroke} strokeWidth="0.8" opacity="0.4" />
        ))}
      </g>
    ))}
    <line x1="40" y1="35" x2="200" y2="35" stroke={stroke} strokeWidth="2" />
    {[60, 100, 140, 180].map((x, i) => (
      <g key={i}>
        <line x1={x} y1="205" x2={x} y2="225" stroke="#8a754f" strokeWidth="1.5" />
        <line x1={x - 2} y1="218" x2={x - 2} y2="228" stroke="#8a754f" strokeWidth="1" />
        <line x1={x + 2} y1="218" x2={x + 2} y2="228" stroke="#8a754f" strokeWidth="1" />
      </g>
    ))}
  </SVG>
);

const Bangle = () => (
  <SVG>
    <ellipse cx="120" cy="200" rx="70" ry="8" fill="#1c1810" opacity="0.10" />
    <defs>
      <linearGradient id="bangG" x1="0" x2="1">
        <stop offset="0" stopColor="#c4ad82" />
        <stop offset="0.5" stopColor="#a55428" />
        <stop offset="1" stopColor="#6b5a3c" />
      </linearGradient>
    </defs>
    <ellipse cx="120" cy="120" rx="85" ry="80" fill="none" stroke="url(#bangG)" strokeWidth="22" />
    <ellipse cx="120" cy="120" rx="85" ry="80" fill="none" stroke={stroke} strokeWidth="2" />
    <ellipse cx="120" cy="120" rx="63" ry="58" fill="none" stroke={stroke} strokeWidth="2" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const x1 = 120 + Math.cos(angle) * 74;
      const y1 = 120 + Math.sin(angle) * 70;
      const x2 = 120 + Math.cos(angle) * 86;
      const y2 = 120 + Math.sin(angle) * 81;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="1.2" opacity="0.7" />;
    })}
  </SVG>
);

const Vase = () => (
  <SVG>
    <ellipse cx="120" cy="220" rx="60" ry="6" fill="#1c1810" opacity="0.10" />
    <g>
      <path d="M 120 50 Q 95 25 80 30 Q 95 60 120 80" fill="#6f7e4a" stroke="#404d24" strokeWidth="1.5" />
      <path d="M 120 60 Q 145 30 165 38 Q 150 70 122 85" fill="#94a06b" stroke="#404d24" strokeWidth="1.5" />
      <path d="M 120 50 Q 120 30 125 20" fill="none" stroke="#404d24" strokeWidth="2" />
    </g>
    <path d="M 80 100 Q 60 130 70 170 Q 75 215 120 218 Q 165 215 170 170 Q 180 130 160 100 Z" fill="#c4ad82" stroke={stroke} strokeWidth="2" />
    <ellipse cx="120" cy="100" rx="40" ry="6" fill="#8a754f" stroke={stroke} strokeWidth="1.5" />
    <path d="M 70 150 Q 120 158 170 150" fill="none" stroke={strokeSoft} strokeWidth="1" />
    <path d="M 75 180 Q 120 188 165 180" fill="none" stroke={strokeSoft} strokeWidth="1" />
    {[90, 105, 120, 135, 150].map((x, i) => (
      <line key={i} x1={x} y1="105" x2={x + (i - 2) * 2} y2="215" stroke={strokeSoft} strokeWidth="0.7" opacity="0.5" />
    ))}
  </SVG>
);

const Coaster = () => (
  <SVG>
    <ellipse cx="120" cy="200" rx="90" ry="8" fill="#1c1810" opacity="0.10" />
    {[
      { cx: 90, cy: 105, r: 50 },
      { cx: 150, cy: 95, r: 50 },
      { cx: 120, cy: 145, r: 52 },
    ].map((c, i) => (
      <g key={i}>
        <circle cx={c.cx} cy={c.cy + 4} r={c.r} fill="#1c1810" opacity="0.06" />
        <circle cx={c.cx} cy={c.cy} r={c.r} fill="#d9c8a6" stroke={stroke} strokeWidth="1.5" />
        {[0.4, 0.6, 0.8].map((m, j) => (
          <circle key={j} cx={c.cx} cy={c.cy} r={c.r * m} fill="none" stroke={strokeSoft} strokeWidth="0.8" opacity="0.6" />
        ))}
        <circle cx={c.cx} cy={c.cy} r={2} fill={stroke} />
      </g>
    ))}
  </SVG>
);

const Chime = () => (
  <SVG>
    <ellipse cx="120" cy="40" rx="36" ry="6" fill="#a89169" stroke={stroke} strokeWidth="1.5" />
    <line x1="120" y1="20" x2="120" y2="36" stroke={stroke} strokeWidth="1.5" />
    {[
      { x: 80, h: 130 },
      { x: 100, h: 160 },
      { x: 120, h: 180 },
      { x: 140, h: 150 },
      { x: 160, h: 120 },
    ].map((t, i) => (
      <g key={i}>
        <line x1={t.x} y1="40" x2={t.x} y2={50 + i * 4} stroke={strokeSoft} strokeWidth="0.8" />
        <rect x={t.x - 7} y={50 + i * 4} width="14" height={t.h} rx="3" fill="#c4ad82" stroke={stroke} strokeWidth="1.5" />
        <ellipse cx={t.x} cy={50 + i * 4} rx="7" ry="2" fill="#8a754f" />
        <ellipse cx={t.x} cy={50 + i * 4 + t.h} rx="7" ry="2" fill="#6b5a3c" />
      </g>
    ))}
    <line x1="120" y1="46" x2="120" y2="200" stroke={strokeSoft} strokeWidth="0.8" strokeDasharray="2 3" />
    <circle cx="120" cy="200" r="6" fill="#a55428" />
    <path d="M 110 210 Q 120 235 130 210" fill="#a55428" />
  </SVG>
);

const Board = () => (
  <SVG>
    <ellipse cx="120" cy="195" rx="90" ry="10" fill="#1c1810" opacity="0.10" />
    <path
      d="M 50 80 L 178 80 Q 200 80 200 95 Q 200 110 178 110 L 178 175 Q 178 185 168 185 L 60 185 Q 50 185 50 175 Z"
      fill="#d9c8a6"
      stroke={stroke}
      strokeWidth="2"
    />
    <circle cx="186" cy="95" r="6" fill="none" stroke={stroke} strokeWidth="1.5" />
    {[100, 115, 130, 145, 160, 175].map((y, i) => (
      <path key={i} d={`M 55 ${y} Q ${100 + i * 5} ${y - (i % 2) * 2} 175 ${y}`} fill="none" stroke={strokeSoft} strokeWidth="0.8" opacity="0.55" />
    ))}
    <ellipse cx="80" cy="140" rx="6" ry="3" fill={stroke} opacity="0.5" />
  </SVG>
);

const Segment = () => (
  <SVG>
    <defs>
      <linearGradient id="segG" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#94a06b" />
        <stop offset="1" stopColor="#556434" />
      </linearGradient>
    </defs>
    <rect x="60" y="20" width="120" height="200" rx="10" fill="url(#segG)" stroke="#2c361a" strokeWidth="2" />
    <ellipse cx="120" cy="80" rx="60" ry="6" fill="#404d24" />
    <ellipse cx="120" cy="160" rx="60" ry="6" fill="#404d24" />
    <path d="M 70 30 Q 120 25 170 30" fill="none" stroke="#404d24" strokeWidth="1.5" />
  </SVG>
);

export const BambooArt = {
  Pole,
  Basket,
  Cup,
  Lamp,
  Plate,
  Flute,
  Mat,
  Bangle,
  Vase,
  Coaster,
  Chime,
  Board,
  Segment,
};

export type ArtKey = keyof typeof BambooArt;

export function renderArt(key: string) {
  const Component = (BambooArt as Record<string, React.ComponentType>)[key] ?? Segment;
  return <Component />;
}
