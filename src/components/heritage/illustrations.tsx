import type { ReactNode } from "react";

// Contemporary folk-painting vectors. Only the five palette colours are used.
const C = "var(--crimson)";
const G = "var(--gold)";
const W = "var(--wood)";
const K = "var(--charcoal)";
const I = "var(--ivory)";

const Ripples = ({
  cx,
  cy,
  r = 14,
  color = G,
}: {
  cx: number;
  cy: number;
  r?: number;
  color?: string;
}) => (
  <>
    <circle
      className="ill-ripple"
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke={color}
      strokeWidth="1.5"
    />
    <circle cx={cx} cy={cy} r={r * 1.5} fill="none" stroke={color} strokeWidth="1" opacity=".5" />
  </>
);
const Strings = ({ d }: { d: string }) => (
  <path className="ill-vib" d={d} fill="none" stroke={K} strokeWidth="1" />
);
const Hills = ({ color = W }: { color?: string }) => (
  <path d="M0 150 V118 Q30 96 62 114 T124 108 T200 112 V150Z" fill={color} />
);

const art: Record<string, ReactNode> = {
  "quan-ho": (
    <>
      <circle cx="158" cy="36" r="20" fill={C} />
      <Hills />
      <path d="M72 150 L80 104 Q93 95 106 104 L114 150Z" fill={C} />
      <path d="M87 104 L93 150 L99 104Z" fill={G} />
      <circle cx="93" cy="87" r="13" fill={I} stroke={K} strokeWidth="2" />
      <path
        className="ill-vib"
        d="M40 66 Q34 100 48 124 M146 66 Q152 100 138 124"
        fill="none"
        stroke={C}
        strokeWidth="2"
      />
      <g className="ill-sway">
        <ellipse cx="93" cy="64" rx="58" ry="13" fill={G} stroke={K} strokeWidth="2" />
        <ellipse cx="93" cy="62" rx="36" ry="7" fill="none" stroke={K} strokeWidth="1" />
      </g>
      <path
        d="M150 122 q13 -18 26 0 q-13 14 -26 0Z M163 108 v28"
        fill={W}
        stroke={K}
        strokeWidth="1"
      />
    </>
  ),
  "ca-tru": (
    <>
      <circle cx="44" cy="40" r="22" fill={G} />
      <path d="M0 126 H200 V150 H0Z" fill={W} />
      <rect x="56" y="100" width="92" height="20" rx="3" fill={C} stroke={K} strokeWidth="2" />
      <path d="M66 100 v20 M138 100 v20" stroke={K} strokeWidth="1" />
      <g className="ill-pop">
        <path d="M82 96 L128 52" stroke={K} strokeWidth="5" strokeLinecap="round" />
        <path d="M112 96 L150 62" stroke={W} strokeWidth="5" strokeLinecap="round" />
      </g>
      <Ripples cx={102} cy={94} r={10} color={C} />
      <path d="M150 30 q10 6 0 14 q-10 8 0 16" fill="none" stroke={K} strokeWidth="1.5" />
    </>
  ),
  "hat-xoan": (
    <>
      <circle cx="100" cy="34" r="18" fill={G} />
      <Hills color={G} />
      <path d="M0 150 V130 Q50 112 100 130 T200 126 V150Z" fill={W} />
      <path
        d="M38 78 Q100 40 162 78 Q150 70 150 86 H50 Q50 70 38 78Z"
        fill={C}
        stroke={K}
        strokeWidth="2"
      />
      <path d="M58 86 V124 M82 86 V124 M118 86 V124 M142 86 V124" stroke={K} strokeWidth="4" />
      <g className="ill-pop">
        <ellipse cx="100" cy="112" rx="13" ry="10" fill={I} stroke={K} strokeWidth="2" />
      </g>
      <Ripples cx={100} cy={112} r={14} color={C} />
    </>
  ),
  cheo: (
    <>
      <path d="M0 118 H200 V150 H0Z" fill={W} />
      <g className="ill-fan">
        {[-60, -36, -12, 12, 36].map((a, i) => (
          <path
            key={a}
            d="M100 124 L92 40 A60 60 0 0 1 118 42Z"
            fill={i % 2 ? G : C}
            stroke={K}
            strokeWidth="1.5"
            transform={`rotate(${a + 12} 100 124)`}
          />
        ))}
        <circle cx="100" cy="124" r="5" fill={K} />
      </g>
      <path d="M22 30 q12 -12 24 0 q12 12 24 0" fill="none" stroke={C} strokeWidth="2" />
      <circle cx="172" cy="34" r="10" fill="none" stroke={G} strokeWidth="2" />
    </>
  ),
  tuong: (
    <>
      <path d="M0 0 H200 V150 H0Z" fill={I} />
      <path
        className="ill-sway"
        d="M70 34 Q60 6 78 14 Q84 -4 100 14 Q116 -4 122 14 Q140 6 130 34Z"
        fill={G}
        stroke={K}
        strokeWidth="2"
      />
      <path
        d="M62 58 Q62 28 100 28 Q138 28 138 58 Q138 108 100 128 Q62 108 62 58Z"
        fill={C}
        stroke={K}
        strokeWidth="2.5"
      />
      <path
        d="M72 56 Q84 44 96 58 Q84 62 72 56Z M128 56 Q116 44 104 58 Q116 62 128 56Z"
        fill={I}
        stroke={K}
        strokeWidth="1.5"
      />
      <circle cx="85" cy="56" r="3" fill={K} />
      <circle cx="115" cy="56" r="3" fill={K} />
      <path d="M100 36 V70 M92 76 Q100 84 108 76" stroke={G} strokeWidth="3" fill="none" />
      <path d="M82 96 Q100 108 118 96 Q100 100 82 96Z" fill={K} />
      <path
        d="M66 76 Q80 84 78 100 M134 76 Q120 84 122 100"
        stroke={K}
        strokeWidth="2"
        fill="none"
      />
    </>
  ),
  "nha-nhac": (
    <>
      <circle cx="100" cy="30" r="16" fill={C} />
      <Ripples cx={100} cy={30} r={20} />
      <path d="M0 132 H200 V150 H0Z" fill={W} />
      <path d="M30 132 V88 H170 V132Z" fill={C} stroke={K} strokeWidth="2" />
      <path
        d="M48 132 V110 a8 8 0 0 1 16 0 V132Z M88 132 V104 a12 12 0 0 1 24 0 V132Z M136 132 V110 a8 8 0 0 1 16 0 V132Z"
        fill={K}
      />
      <path
        d="M20 88 Q100 62 180 88 Q172 80 170 76 H30 Q28 80 20 88Z"
        fill={G}
        stroke={K}
        strokeWidth="2"
      />
      <path
        d="M52 76 Q100 50 148 76 Q142 68 140 62 H60 Q58 68 52 76Z"
        fill={G}
        stroke={K}
        strokeWidth="2"
      />
      <path d="M66 62 V76 M134 62 V76" stroke={K} strokeWidth="2" />
    </>
  ),
  "bai-choi": (
    <>
      <circle cx="166" cy="30" r="14" fill={G} />
      <path d="M0 134 H200 V150 H0Z" fill={W} />
      {[34, 100, 166].map((x) => (
        <g key={x}>
          <path
            d={`M${x - 26} 84 L${x} 56 L${x + 26} 84Z`}
            fill={x === 100 ? C : G}
            stroke={K}
            strokeWidth="2"
          />
          <path
            d={`M${x - 18} 84 V106 H${x + 18} V84 M${x - 14} 106 V134 M${x + 14} 106 V134`}
            fill="none"
            stroke={K}
            strokeWidth="2.5"
          />
        </g>
      ))}
      <g className="ill-pop">
        <rect
          x="60"
          y="20"
          width="12"
          height="26"
          rx="2"
          fill={I}
          stroke={K}
          strokeWidth="1.5"
          transform="rotate(-14 66 33)"
        />
        <rect
          x="124"
          y="14"
          width="12"
          height="26"
          rx="2"
          fill={C}
          stroke={K}
          strokeWidth="1.5"
          transform="rotate(12 130 27)"
        />
      </g>
      <path d="M0 10 H200" stroke={C} strokeWidth="1.5" strokeDasharray="10 6" />
    </>
  ),
  "don-ca-tai-tu": (
    <>
      <circle cx="40" cy="36" r="18" fill={G} />
      <path
        d="M150 96 V44 M150 44 q-22 -4 -30 12 M150 44 q22 -6 32 8 M150 44 q-10 -18 -26 -14 M150 44 q12 -18 28 -12"
        fill="none"
        stroke={K}
        strokeWidth="2.5"
      />
      <g className="ill-sway" style={{ transformOrigin: "50% 100%" }}>
        <path
          d="M34 98 Q100 122 166 98 Q150 124 100 124 Q50 124 34 98Z"
          fill={C}
          stroke={K}
          strokeWidth="2"
        />
        <circle cx="92" cy="92" r="11" fill={W} stroke={K} strokeWidth="2" />
        <path d="M100 86 L130 62" stroke={K} strokeWidth="3" />
      </g>
      <path
        className="ill-vib"
        d="M0 130 q12 -8 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 M0 142 q12 -8 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0"
        fill="none"
        stroke={W}
        strokeWidth="2"
      />
    </>
  ),
  "cai-luong": (
    <>
      <path d="M0 0 H200 V150 H0Z" fill={K} />
      <path d="M100 0 L60 150 H140Z" fill={G} opacity=".35" />
      <path d="M0 128 H200 V150 H0Z" fill={W} />
      <path
        className="ill-sway"
        d="M0 0 H76 Q70 60 30 120 H0Z"
        fill={C}
        stroke={G}
        strokeWidth="2"
      />
      <path
        className="ill-sway"
        d="M200 0 H124 Q130 60 170 120 H200Z"
        fill={C}
        stroke={G}
        strokeWidth="2"
      />
      <circle cx="100" cy="90" r="16" fill={I} stroke={G} strokeWidth="2" />
      <path d="M100 74 V40 M94 44 h12 M94 52 h12" stroke={I} strokeWidth="3" />
      <Strings d="M97 40 V100 M103 40 V100" />
      <path d="M0 14 H200" stroke={G} strokeWidth="3" />
    </>
  ),
  "cong-chieng-tay-nguyen": (
    <>
      <path d="M0 0 H200 V150 H0Z" fill={K} />
      <path d="M0 150 L40 96 L74 132 L112 84 L150 128 L176 104 L200 130 V150Z" fill={W} />
      <path d="M14 30 H186" stroke={G} strokeWidth="4" />
      {[
        [44, 62, 20],
        [100, 72, 28],
        [158, 60, 17],
      ].map(([x, y, r]) => (
        <g key={x}>
          <path d={`M${x} 30 V${(y ?? 0) - (r ?? 0)}`} stroke={I} strokeWidth="1.5" />
          <circle cx={x} cy={y} r={r} fill={G} stroke={I} strokeWidth="1.5" />
          <circle cx={x} cy={y} r={(r ?? 0) * 0.32} fill={C} />
          <circle
            className="ill-ripple"
            cx={x}
            cy={y}
            r={(r ?? 0) + 4}
            fill="none"
            stroke={G}
            strokeWidth="1.5"
          />
        </g>
      ))}
      <path className="ill-pop" d="M100 148 Q88 128 100 112 Q112 128 100 148Z" fill={C} />
    </>
  ),
  then: (
    <>
      <circle cx="160" cy="32" r="16" fill={G} />
      <path d="M0 150 L36 92 L70 126 L104 80 L140 124 L168 98 L200 130 V150Z" fill={W} />
      <g transform="rotate(28 90 86)">
        <rect x="87" y="6" width="6" height="88" fill={K} />
        <path d="M80 12 h20 M80 22 h20" stroke={C} strokeWidth="3" />
        <circle cx="90" cy="108" r="24" fill={C} stroke={K} strokeWidth="2.5" />
        <circle cx="90" cy="108" r="6" fill={I} />
        <Strings d="M88.5 10 V122 M91.5 10 V122" />
      </g>
      <Ripples cx={52} cy={52} r={8} color={C} />
    </>
  ),
  "dan-bau": (
    <>
      <path d="M22 104 H178 L170 122 H30Z" fill={W} stroke={K} strokeWidth="2" />
      <path d="M40 104 Q30 50 62 26" fill="none" stroke={K} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="38" cy="92" rx="11" ry="9" fill={C} stroke={K} strokeWidth="2" />
      <path className="ill-vib" d="M44 62 L172 102" stroke={G} strokeWidth="1.8" />
      <circle cx="172" cy="104" r="4" fill={K} />
      <Ripples cx={150} cy={50} r={10} color={C} />
    </>
  ),
  "dan-tranh": (
    <>
      <path
        d="M18 104 Q100 78 182 60 L186 92 Q100 112 22 128Z"
        fill={W}
        stroke={K}
        strokeWidth="2"
      />
      <g className="ill-vib" stroke={G} strokeWidth="1">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M22 ${108 + i * 2.8} L184 ${64 + i * 4}`} />
        ))}
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${56 + i * 20} ${92 - i * 3} l4 -8 l4 8Z`}
          fill={C}
          stroke={K}
          strokeWidth="1"
        />
      ))}
      <circle cx="40" cy="38" r="14" fill={C} />
    </>
  ),
  "dan-nguyet": (
    <>
      <g transform="rotate(-32 100 80)">
        <rect x="96" y="-8" width="8" height="78" fill={K} />
        <path d="M86 -2 h28 M86 10 h28" stroke={W} strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="100" r="36" fill={G} stroke={K} strokeWidth="2.5" />
        <circle cx="100" cy="100" r="26" fill="none" stroke={C} strokeWidth="1.5" />
        <rect x="90" y="116" width="20" height="5" fill={K} />
        <Strings d="M98 -4 V118 M102 -4 V118" />
      </g>
      <path d="M150 28 q10 6 0 14 q-10 8 0 16" fill="none" stroke={C} strokeWidth="2" />
    </>
  ),
  "dan-nhi": (
    <>
      <rect x="88" y="12" width="6" height="112" fill={K} />
      <path d="M78 22 h26 M78 34 h26" stroke={C} strokeWidth="4" strokeLinecap="round" />
      <rect x="72" y="98" width="38" height="26" rx="6" fill={W} stroke={K} strokeWidth="2" />
      <circle cx="91" cy="111" r="7" fill={G} />
      <Strings d="M90 24 V104 M93 24 V104" />
      <g className="ill-sway" style={{ transformOrigin: "50% 50%" }}>
        <path d="M34 108 L168 64" stroke={C} strokeWidth="3" strokeLinecap="round" />
        <path d="M34 112 L168 68" stroke={I} strokeWidth="1" />
      </g>
      <path d="M0 134 H200" stroke={W} strokeWidth="2" />
    </>
  ),
  "dan-day": (
    <>
      <g transform="rotate(24 100 80)">
        <rect x="97" y="-14" width="6" height="104" fill={K} />
        <path
          d="M88 -8 h24 M88 2 h24 M88 12 h24"
          stroke={G}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[30, 42, 54, 66, 78].map((y) => (
          <path key={y} d={`M97 ${y} h6`} stroke={I} strokeWidth="1.5" />
        ))}
        <path d="M80 88 H120 L128 136 H72Z" fill={W} stroke={K} strokeWidth="2.5" />
        <path d="M94 104 h12 v12 h-12Z" fill={C} />
        <Strings d="M98 -10 V128 M100 -10 V128 M102 -10 V128" />
      </g>
    </>
  ),
  "sao-truc": (
    <>
      <circle cx="160" cy="34" r="16" fill={G} />
      <g transform="rotate(-18 100 80)">
        <rect x="18" y="72" width="164" height="14" rx="7" fill={W} stroke={K} strokeWidth="2" />
        <path d="M58 72 v14 M132 72 v14" stroke={K} strokeWidth="1.5" />
        {[72, 88, 104, 118, 146, 160].map((x) => (
          <circle key={x} cx={x} cy="79" r="2.6" fill={K} />
        ))}
        <ellipse cx="38" cy="79" rx="4" ry="3" fill={K} />
        <path d="M22 79 q-10 16 -4 30" stroke={C} strokeWidth="2" fill="none" />
      </g>
      <path
        className="ill-vib"
        d="M24 40 q12 -10 24 0 t24 0 M40 58 q10 -8 20 0 t20 0"
        fill="none"
        stroke={C}
        strokeWidth="1.8"
      />
    </>
  ),
  khen: (
    <>
      <path d="M0 150 L50 110 L90 136 L130 102 L200 140 V150Z" fill={W} />
      <g className="ill-sway" style={{ transformOrigin: "50% 80%" }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M${76 + i * 5} 108 Q${84 + i * 5} 70 ${118 + i * 9} ${22 + i * 4}`}
            fill="none"
            stroke={i % 2 ? G : K}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ))}
        <path d="M56 104 Q92 88 128 104 Q92 122 56 104Z" fill={C} stroke={K} strokeWidth="2" />
        <path d="M56 104 L26 112" stroke={K} strokeWidth="5" strokeLinecap="round" />
      </g>
      <Ripples cx={166} cy={50} r={8} color={C} />
    </>
  ),
  "ken-bau": (
    <>
      <g transform="rotate(-24 100 78)">
        <rect x="26" y="74" width="100" height="8" fill={K} />
        {[52, 66, 80, 94, 108].map((x) => (
          <circle key={x} cx={x} cy="78" r="2" fill={G} />
        ))}
        <path
          d="M126 70 Q150 62 168 46 V110 Q150 94 126 86Z"
          fill={G}
          stroke={K}
          strokeWidth="2.5"
        />
        <rect x="14" y="75" width="14" height="6" fill={C} />
        <path d="M40 74 q-8 20 6 34" stroke={C} strokeWidth="2" fill="none" />
      </g>
      <Ripples cx={168} cy={52} r={12} color={C} />
    </>
  ),
  trong: (
    <>
      <path d="M0 132 H200 V150 H0Z" fill={W} />
      <path d="M58 70 Q50 100 58 130 H142 Q150 100 142 70Z" fill={C} stroke={K} strokeWidth="2.5" />
      <path d="M64 86 H136 M62 114 H138" stroke={G} strokeWidth="2" />
      <ellipse cx="100" cy="70" rx="42" ry="12" fill={I} stroke={K} strokeWidth="2.5" />
      <Ripples cx={100} cy={70} r={16} color={C} />
      <g className="ill-pop">
        <path d="M70 62 L42 20" stroke={K} strokeWidth="5" strokeLinecap="round" />
        <path d="M130 62 L158 20" stroke={K} strokeWidth="5" strokeLinecap="round" />
        <circle cx="70" cy="62" r="5" fill={G} />
        <circle cx="130" cy="62" r="5" fill={G} />
      </g>
    </>
  ),
  "cong-chieng": (
    <>
      <path
        d="M36 20 H164 M48 20 V132 M152 20 V132 M36 132 H60 M140 132 H164"
        stroke={K}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M80 22 L88 44 M120 22 L112 44" stroke={C} strokeWidth="2" />
      <circle cx="100" cy="80" r="40" fill={G} stroke={K} strokeWidth="2.5" />
      <circle cx="100" cy="80" r="29" fill="none" stroke={W} strokeWidth="1.5" />
      <circle cx="100" cy="80" r="11" fill={C} stroke={K} strokeWidth="2" />
      <circle
        className="ill-ripple"
        cx="100"
        cy="80"
        r="44"
        fill="none"
        stroke={C}
        strokeWidth="2"
      />
      <path
        className="ill-pop"
        d="M170 120 L140 96"
        stroke={W}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  ),
  phach: (
    <>
      <circle cx="160" cy="34" r="14" fill={C} />
      <path d="M28 112 H172 L164 128 H36Z" fill={W} stroke={K} strokeWidth="2" />
      <path d="M34 100 H166 V112 H34Z" fill={G} stroke={K} strokeWidth="2" />
      <path d="M70 100 v12 M130 100 v12" stroke={K} strokeWidth="1.5" />
      <g className="ill-pop">
        <path d="M84 92 L50 40" stroke={K} strokeWidth="6" strokeLinecap="round" />
        <path
          d="M112 92 L138 44 M120 92 L146 46"
          stroke={W}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      <Ripples cx={100} cy={96} r={9} color={C} />
    </>
  ),
};

export function Illustration({ id, label }: { id: string; label: string }) {
  return (
    <svg
      viewBox="0 0 200 150"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label={`Minh họa ${label}`}
    >
      <rect width="200" height="150" fill={I} />
      {art[id]}
    </svg>
  );
}
