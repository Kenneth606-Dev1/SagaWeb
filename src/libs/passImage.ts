import { PIECES } from "@/lib/drumGeometry";
import { UI_COPY, type Locale } from "@/lib/i18n";
import {
  GAME_IDS,
  CONQUER_SCORE,
  conqueredCount,
  rankFor,
  totalScore,
  type PassState,
} from "@/lib/heritagePass";

// The palette as canvas colours (same values as the tokens in styles.css).
const CRIMSON = "#9F302B";
const IVORY = "#F5EBDD";
const CHARCOAL = "#292522";
const GOLD = "#C49A55";
const BRONZE_HI = "#FFF6D1";
const BRONZE_LO = "#6A4716";

const W = 1200;
const H = 1680;
const DISPLAY = '"Playfair Display", Georgia, serif';
const SANS = '"Be Vietnam Pro", system-ui, sans-serif';

export const DEFAULT_PASS_NAME = "Lữ Khách Di Sản";

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, gap: number) {
  let cursor = x;
  for (const ch of text) {
    ctx.fillText(ch, cursor, y);
    cursor += ctx.measureText(ch).width + gap;
  }
}

/** Largest size from `from` down to `min` at which the text fits `max` pixels. */
function fit(ctx: CanvasRenderingContext2D, text: string, font: (px: number) => string, from: number, min: number, max: number) {
  let px = from;
  ctx.font = font(px);
  while (px > min && ctx.measureText(text).width > max) {
    px -= 4;
    ctx.font = font(px);
  }
}

function drum(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, colour: string, alpha: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = colour;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.2;
  for (const piece of PIECES) {
    const path = new Path2D(piece.d);
    if (piece.kind === "line") ctx.stroke(path);
    else ctx.fill(path);
  }
  ctx.restore();
}

/** Draws the pass at 1200x1680 and returns it as a PNG. */
export async function renderPassPng(pass: PassState, locale: Locale = "vi"): Promise<Blob> {
  const copy = UI_COPY[locale].pass;
  const name = pass.name.trim() || copy.defaultName;
  const total = totalScore(pass);
  const rank = rankFor(total, locale);
  const kickerUpper = copy.cardKicker.toUpperCase();
  const holderUpper = copy.holderLabel.toUpperCase();
  try {
    await Promise.all([
      document.fonts.load(`700 96px ${DISPLAY}`, name + rank),
      document.fonts.load(`italic 500 64px ${DISPLAY}`, rank),
      document.fonts.load(`500 30px ${SANS}`, `${kickerUpper} ${copy.pngTotalLabel} ${copy.pngConqueredLabel}`),
      document.fonts.load(`600 30px ${SANS}`, kickerUpper),
    ]);
  } catch {
    // Fallback fonts still give a readable card.
  }

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");

  rounded(ctx, 0, 0, W, H, 72);
  ctx.clip();
  const bg = ctx.createRadialGradient(W * 0.3, H * 0.2, 80, W * 0.5, H * 0.5, H * 0.85);
  bg.addColorStop(0, "#B23A33");
  bg.addColorStop(0.55, CRIMSON);
  bg.addColorStop(1, "#5C1C19");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Embossed drum: a dark copy, a light copy, then the face itself.
  drum(ctx, W * 0.7 + 5, H * 0.62 + 5, 6.4, CHARCOAL, 0.45);
  drum(ctx, W * 0.7 - 4, H * 0.62 - 4, 6.4, BRONZE_HI, 0.3);
  drum(ctx, W * 0.7, H * 0.62, 6.4, "#A8402F", 1);

  // Holographic sweep.
  const holo = ctx.createLinearGradient(0, H * 0.15, W, H * 0.85);
  holo.addColorStop(0.18, "rgba(255,246,209,0)");
  holo.addColorStop(0.36, "rgba(255,246,209,0.26)");
  holo.addColorStop(0.44, "rgba(196,154,85,0.2)");
  holo.addColorStop(0.52, "rgba(255,246,209,0)");
  holo.addColorStop(0.66, "rgba(245,235,221,0.16)");
  holo.addColorStop(0.78, "rgba(245,235,221,0)");
  ctx.fillStyle = holo;
  ctx.fillRect(0, 0, W, H);

  // Bronze frame.
  const frame = ctx.createLinearGradient(0, 0, W, H);
  frame.addColorStop(0, BRONZE_HI);
  frame.addColorStop(0.5, GOLD);
  frame.addColorStop(1, BRONZE_LO);
  ctx.strokeStyle = frame;
  ctx.lineWidth = 10;
  rounded(ctx, 26, 26, W - 52, H - 52, 52);
  ctx.stroke();
  ctx.lineWidth = 2;
  rounded(ctx, 48, 48, W - 96, H - 96, 36);
  ctx.stroke();

  // Lanyard slot.
  ctx.fillStyle = CHARCOAL;
  rounded(ctx, W / 2 - 110, 86, 220, 44, 22);
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = GOLD;
  ctx.font = `600 34px ${SANS}`;
  spaced(ctx, kickerUpper, 110, 250, 11);
  ctx.fillStyle = IVORY;
  ctx.font = `500 58px ${DISPLAY}`;
  ctx.fillText("Traditions", 110, 340);
  ctx.fillStyle = GOLD;
  ctx.font = `italic 500 58px ${DISPLAY}`;
  ctx.fillText("meets", 110 + 300, 340);
  ctx.fillStyle = IVORY;
  ctx.font = `500 58px ${DISPLAY}`;
  ctx.fillText("Modernity", 110, 410);

  ctx.fillStyle = GOLD;
  ctx.font = `500 28px ${SANS}`;
  spaced(ctx, holderUpper, 110, 640, 8);
  ctx.fillStyle = IVORY;
  fit(ctx, name, (px) => `700 ${px}px ${DISPLAY}`, 124, 56, W - 220);
  ctx.fillText(name, 110, 770);
  ctx.fillStyle = BRONZE_HI;
  fit(ctx, rank, (px) => `italic 500 ${px}px ${DISPLAY}`, 72, 44, W - 220);
  ctx.fillText(rank, 110, 880);

  ctx.fillStyle = frame;
  ctx.fillRect(110, 1180, W - 220, 3);
  const stat = (label: string, value: string, x: number) => {
    ctx.fillStyle = GOLD;
    ctx.font = `500 26px ${SANS}`;
    spaced(ctx, label, x, 1250, 6);
    ctx.fillStyle = IVORY;
    ctx.font = `700 132px ${DISPLAY}`;
    ctx.fillText(value, x, 1390);
  };
  stat(copy.pngTotalLabel, String(total), 110);
  stat(copy.pngConqueredLabel, `${conqueredCount(pass)}/${GAME_IDS.length}`, 640);

  // One diamond per mini-game, filled once conquered.
  GAME_IDS.forEach((id, i) => {
    ctx.save();
    ctx.translate(132 + i * 62, 1500);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4;
    ctx.strokeRect(-16, -16, 32, 32);
    if ((pass.best[id] ?? 0) >= CONQUER_SCORE) {
      ctx.fillStyle = BRONZE_HI;
      ctx.fillRect(-16, -16, 32, 32);
    }
    ctx.restore();
  });
  ctx.fillStyle = IVORY;
  ctx.globalAlpha = 0.8;
  ctx.font = `500 26px ${SANS}`;
  ctx.textAlign = "right";
  ctx.fillText(copy.pngFooter, W - 110, 1510);

  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG export failed"))), "image/png"),
  );
}

export function passFileName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `the-di-san${slug ? `-${slug}` : ""}.png`;
}
