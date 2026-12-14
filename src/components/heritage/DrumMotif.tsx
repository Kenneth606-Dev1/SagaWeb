import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { PIECES, r2, rand } from "@/lib/drumGeometry";
import { useUi } from "@/lib/i18n";

const fillOf = {
  ink: "var(--j-fg)",
  crimson: "var(--crimson)",
  gold: "var(--gold)",
  line: "none",
} as const;

/** Static drum face used as a faint background motif and as the logo mark. */
export function DrumMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden>
      {PIECES.map((p, i) =>
        p.kind === "line" ? (
          <path key={i} d={p.d} fill="none" stroke="currentColor" strokeWidth="1.2" />
        ) : (
          <path key={i} d={p.d} fill="currentColor" />
        ),
      )}
    </svg>
  );
}

const heroPolar = (r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r2(Math.cos(a) * r), r2(Math.sin(a) * r)];
};

const HERO_RAYS = Array.from({ length: 14 }, (_, i) => {
  const deg = (i * 360) / 14;
  const [ax, ay] = heroPolar(10, deg - 8.5);
  const [bx, by] = heroPolar(10, deg + 8.5);
  const [cx, cy] = heroPolar(28.5, deg);
  const mid = deg + 360 / 28;
  const [mx0, my0] = heroPolar(14, mid);
  const [mx1, my1] = heroPolar(24.5, mid);
  const [lx, ly] = heroPolar(20, mid - 3.2);
  const [rx, ry] = heroPolar(20, mid + 3.2);
  return {
    ray: `M${ax} ${ay} L${cx} ${cy} L${bx} ${by} Z`,
    feather: `M${mx0} ${my0} L${lx} ${ly} L${mx1} ${my1} L${rx} ${ry} Z`,
  };
});

const HERO_BIRDS = Array.from({ length: 10 }, (_, i) => {
  const deg = i * 36;
  // Stylized Lac bird flying counter-clockwise along the ring (r ~ 42.5)
  const [tailX, tailY] = heroPolar(41.5, deg - 12);
  const [tailTopX, tailTopY] = heroPolar(45.5, deg - 13.5);
  const [bodyBackX, bodyBackY] = heroPolar(41.5, deg - 4);
  const [wingTopX, wingTopY] = heroPolar(49.5, deg - 1);
  const [wingBotX, wingBotY] = heroPolar(36, deg + 1);
  const [neckX, neckY] = heroPolar(43, deg + 5);
  const [headX, headY] = heroPolar(45.5, deg + 8.5);
  const [beakX, beakY] = heroPolar(44, deg + 14.5);
  const [crestX, crestY] = heroPolar(48.5, deg + 6.5);
  return {
    body: `M${tailTopX} ${tailTopY} L${bodyBackX} ${bodyBackY} L${wingTopX} ${wingTopY} L${neckX} ${neckY} L${headX} ${headY} L${beakX} ${beakY} L${neckX} ${neckY} L${wingBotX} ${wingBotY} L${tailX} ${tailY} Z`,
    crest: `M${headX} ${headY} L${crestX} ${crestY}`,
  };
});

const HERO_PEARLS = Array.from({ length: 28 }, (_, i) => {
  const [cx, cy] = heroPolar(60.75, (i * 360) / 28);
  return { cx, cy };
});

const HERO_TEETH = Array.from({ length: 36 }, (_, i) => {
  const deg = i * 10;
  const [ax, ay] = heroPolar(72, deg - 3.8);
  const [bx, by] = heroPolar(72, deg + 3.8);
  const [cx, cy] = heroPolar(82, deg);
  return `M${ax} ${ay} L${cx} ${cy} L${bx} ${by} Z`;
});

const HERO_TICKS = Array.from({ length: 72 }, (_, i) => {
  const deg = i * 5;
  const [x0, y0] = heroPolar(88.5, deg);
  const [x1, y1] = heroPolar(i % 2 === 0 ? 94.5 : 92, deg);
  return `M${x0} ${y0} L${x1} ${y1}`;
});

/** Crisp vector Dong Son drum face for the Opening Hero. */
export function HeroDrumVector({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  const ui = useUi();
  return (
    <svg
      viewBox="-112 -112 224 224"
      className={className}
      style={style}
      shapeRendering="geometricPrecision"
      role="img"
      aria-label={ui.hero.drumAlt}
    >
      {/* Concentric structural rings */}
      {[7.5, 10, 31, 33.2, 52, 54.2, 67.2, 69.5, 84.2, 86.4, 96.8, 99.5].map((r, i) => (
        <circle
          key={r}
          cx={0}
          cy={0}
          r={r}
          fill="none"
          stroke={i % 2 === 0 ? "#9B795C" : "#C49A55"}
          strokeWidth={r === 99.5 || r === 31 ? 1.05 : 0.65}
          opacity={i % 2 === 0 ? 0.68 : 0.78}
        />
      ))}

      {/* Central 14-ray sun star & inner medallion */}
      <circle cx={0} cy={0} r={4.2} fill="#C49A55" opacity={0.85} />
      {HERO_RAYS.map((item, i) => (
        <g key={i}>
          <path
            d={item.ray}
            fill="#C49A55"
            fillOpacity={0.28}
            stroke="#C49A55"
            strokeWidth={0.75}
            strokeLinejoin="round"
          />
          <path
            d={item.feather}
            fill="none"
            stroke="#9B795C"
            strokeWidth={0.55}
            opacity={0.7}
          />
        </g>
      ))}

      {/* Flying Lac birds ring */}
      {HERO_BIRDS.map((bird, i) => (
        <g key={i}>
          <path
            d={bird.body}
            fill="#C49A55"
            fillOpacity={0.22}
            stroke="#9B795C"
            strokeWidth={0.7}
            strokeLinejoin="round"
          />
          <path
            d={bird.crest}
            fill="none"
            stroke="#C49A55"
            strokeWidth={0.7}
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Pearl / dotted ring */}
      {HERO_PEARLS.map((p, i) => (
        <g key={i}>
          <circle
            cx={p.cx}
            cy={p.cy}
            r={3.2}
            fill="none"
            stroke="#9B795C"
            strokeWidth={0.55}
            opacity={0.65}
          />
          <circle cx={p.cx} cy={p.cy} r={1.35} fill="#C49A55" opacity={0.85} />
        </g>
      ))}

      {/* Sawtooth comb-teeth band */}
      {HERO_TEETH.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={i % 2 === 0 ? "#9B795C" : "#C49A55"}
          fillOpacity={0.18}
          stroke={i % 2 === 0 ? "#9B795C" : "#C49A55"}
          strokeWidth={0.65}
          strokeLinejoin="round"
        />
      ))}

      {/* Outer rim radial ticks */}
      {HERO_TICKS.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={i % 2 === 0 ? "#9B795C" : "#C49A55"}
          strokeWidth={i % 2 === 0 ? 0.7 : 0.5}
          opacity={0.7}
        />
      ))}
    </svg>
  );
}

const SHARDS = [
  { d: "M-148 -46 L-120 -58 L-128 -28Z", kind: "crimson" },
  { d: "M-156 44 L-126 38 L-138 72Z", kind: "ink" },
  { d: "M-118 96 L-98 88 L-104 114Z", kind: "gold" },
  { d: "M108 88 L130 98 L104 110Z", kind: "crimson" },
  { d: "M136 34 L158 48 L132 60Z", kind: "gold" },
  { d: "M-112 -104 L-96 -92 L-116 -86Z", kind: "gold" },
  { d: "M42 104 L62 112 L40 120Z", kind: "ink" },
  { d: "M-58 106 L-38 98 L-44 120Z", kind: "crimson" },
] as const;

/** Hero assembly: drum fragments and sharp shards fly in and settle around the centre. */
export function HeroDrum({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const all = [...PIECES, ...SHARDS];
  return (
    <svg
      viewBox="-180 -130 360 260"
      className={className}
      role="img"
      aria-label="Mặt trống đồng Đông Sơn"
    >
      <g className="drum-turn">
        {all.map((p, i) => {
          const angle = rand(i) * Math.PI * 2;
          const dist = 160 + rand(i + 99) * 260;
          const from = reduced
            ? { opacity: 0 }
            : {
                x: r2(Math.cos(angle) * dist),
                y: r2(Math.sin(angle) * dist),
                rotate: Math.round((rand(i + 7) - 0.5) * 540),
                scale: r2(1.6 + rand(i + 31) * 2.2),
                opacity: 0,
              };
          return (
            <motion.path
              key={i}
              d={p.d}
              fill={fillOf[p.kind]}
              stroke={p.kind === "line" ? "var(--j-fg)" : "none"}
              strokeWidth={p.kind === "line" ? 1.4 : 0}
              initial={from}
              animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
              transition={{
                duration: 1.5,
                delay: 0.15 + rand(i + 3) * 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          );
        })}
      </g>
    </svg>
  );
}

/** Stylised ancient cloud scroll. */
export function CloudMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 90"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M8 70 H150 q34 0 34 -24 q0 -22 -24 -22 q-20 0 -20 16 q0 12 12 12 q8 0 8 -7" />
      <path d="M30 56 H104 q26 0 26 -20 q0 -18 -20 -18 q-16 0 -16 13 q0 9 9 9" />
      <path d="M60 42 q-22 0 -22 -14 q0 -12 14 -12 q10 0 10 8" />
      <path d="M170 82 H214" />
    </svg>
  );
}
