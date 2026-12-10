/** Dong Son drum face as SVG path data, in a -100..100 box. */
export const r2 = (n: number) => Math.round(n * 100) / 100;
const polar = (r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r2(Math.cos(a) * r), r2(Math.sin(a) * r)];
};
const arc = (r: number, a0: number, a1: number) => {
  const [x0, y0] = polar(r, a0);
  const [x1, y1] = polar(r, a1);
  return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
};
const tri = (r0: number, r1: number, deg: number, half: number) => {
  const [ax, ay] = polar(r0, deg - half);
  const [bx, by] = polar(r0, deg + half);
  const [cx, cy] = polar(r1, deg);
  return `M${ax} ${ay} L${bx} ${by} L${cx} ${cy}Z`;
};
/** Deterministic pseudo-random in [0,1) so server and browser agree. */
export const rand = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return x - Math.floor(x);
};

export type Piece = { d: string; kind: "line" | "ink" | "crimson" | "gold" };

function drumPieces(): Piece[] {
  const pieces: Piece[] = [];
  // Central 14-ray sun of the Dong Son drum.
  for (let i = 0; i < 14; i++) pieces.push({ d: tri(9, 30, (i * 360) / 14, 9), kind: "crimson" });
  for (const r of [34, 52, 74, 98]) {
    for (let i = 0; i < 6; i++) pieces.push({ d: arc(r, i * 60 + 3, i * 60 + 57), kind: "line" });
  }
  // Flying-bird ring.
  for (let i = 0; i < 10; i++) {
    const a = i * 36;
    const [x0, y0] = polar(40, a - 9);
    const [x1, y1] = polar(47, a);
    const [x2, y2] = polar(40, a + 9);
    const [x3, y3] = polar(43, a);
    pieces.push({ d: `M${x0} ${y0} L${x1} ${y1} L${x2} ${y2} L${x3} ${y3}Z`, kind: "ink" });
  }
  // Dotted ring.
  for (let i = 0; i < 30; i++) {
    const [x, y] = polar(63, i * 12);
    pieces.push({ d: `M${x - 2} ${y} a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0Z`, kind: "gold" });
  }
  // Sawtooth rim.
  for (let i = 0; i < 40; i++) pieces.push({ d: tri(78, 94, i * 9, 3.6), kind: "ink" });
  return pieces;
}

export const PIECES = drumPieces();
