import { useEffect, useRef } from "react";

import { useJourney } from "./JourneyEngine";

const SLICES = 46;
const MAX_OFFSCREEN_W = 640;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function fadeWindow(progress: number, start: number, end: number, pad = 0.06): number {
  if (progress <= start || progress >= end) return 0;
  const fadeIn = clamp((progress - start) / pad, 0, 1);
  const fadeOut = clamp((end - progress) / pad, 0, 1);
  return Math.min(fadeIn, fadeOut);
}

/** Pre-scales a large PNG onto an offscreen canvas once so per-frame slicing stays 60fps. */
function loadScaledSprite(
  src: string,
  onReady: (canvas: HTMLCanvasElement, w: number, h: number) => void,
): () => void {
  let cancelled = false;
  const img = new Image();
  img.decoding = "async";
  img.onload = () => {
    if (cancelled || !img.naturalWidth || !img.naturalHeight) return;
    const scale = Math.min(1, MAX_OFFSCREEN_W / img.naturalWidth);
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const ctx = off.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, w, h);
    onReady(off, w, h);
  };
  img.src = src;
  return () => {
    cancelled = true;
  };
}

type Ember = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number };

function drawSlicedWave(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  sw: number,
  sh: number,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  time: number,
  baseAmp: number,
  freq: number,
  tailWeight: boolean,
) {
  const srcSliceW = sw / SLICES;
  const dstSliceW = dw / SLICES;

  for (let i = 0; i < SLICES; i++) {
    const t = i / (SLICES - 1);
    const amp = tailWeight ? baseAmp * (0.28 + t * 0.95) : baseAmp;
    const offsetY = Math.sin(time * 0.003 + i * freq) * amp;
    ctx.drawImage(
      sprite,
      i * srcSliceW,
      0,
      srcSliceW + 0.5,
      sh,
      dx + i * dstSliceW,
      dy + offsetY,
      dstSliceW + 0.8,
      dh,
    );
  }
}

export function SacredGuardians() {
  const { progressRef, velocityRef, scrollRef, trackRef } = useJourney();

  const dragonCanvasRef = useRef<HTMLCanvasElement>(null);
  const phoenixCanvasRef = useRef<HTMLCanvasElement>(null);
  const turtleWrapRef = useRef<HTMLDivElement>(null);
  const turtleGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dragonSprite: { c: HTMLCanvasElement; w: number; h: number } | null = null;
    let phoenixSprite: { c: HTMLCanvasElement; w: number; h: number } | null = null;

    const cancelDragon = loadScaledSprite("/assets/rong-vang.png", (c, w, h) => {
      dragonSprite = { c, w, h };
    });
    const cancelPhoenix = loadScaledSprite("/assets/phung-hoang.png", (c, w, h) => {
      phoenixSprite = { c, w, h };
    });

    const embers: Ember[] = [];
    let dragonCleared = true;
    let phoenixCleared = true;
    let dragonAlphaSmooth = 0;
    let phoenixAlphaSmooth = 0;
    let turtleAlphaSmooth = 0;
    let frameCount = 0;
    let contentOverlapFactor = 1;

    const syncSizes = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (const ref of [dragonCanvasRef, phoenixCanvasRef]) {
        const canvas = ref.current;
        if (!canvas) continue;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        const ctx = canvas.getContext("2d");
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    syncSizes();
    window.addEventListener("resize", syncSizes);

    /** Checks every 8 frames if a text/card block sits near the center corridor to auto-dim guardians. */
    const measureContentDim = (vw: number) => {
      const track = trackRef.current;
      if (!track) return 1;
      const cards = track.querySelectorAll<HTMLElement>("[data-station], header");
      for (const el of cards) {
        const rect = el.getBoundingClientRect();
        if (rect.right > vw * 0.18 && rect.left < vw * 0.82) {
          return 0.32;
        }
      }
      return 0.72;
    };

    let raf = 0;
    const tick = (time: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const progress = progressRef.current;
      const velocity = velocityRef.current;
      const scroll = scrollRef.current;

      frameCount++;
      if (frameCount % 8 === 0) {
        contentOverlapFactor = measureContentDim(vw);
      }

      // 1. Rồng Vàng (progress: 0.05 -> 0.45)
      const dragonWindow = fadeWindow(progress, 0.05, 0.45, 0.06);
      const dragonCanvas = dragonCanvasRef.current;
      if (dragonCanvas) {
        const ctx = dragonCanvas.getContext("2d");
        if (ctx) {
          if (dragonWindow > 0.01 && dragonSprite) {
            dragonCleared = false;
            ctx.clearRect(0, 0, vw, vh);

            const targetAlpha = dragonWindow * contentOverlapFactor;
            dragonAlphaSmooth += (targetAlpha - dragonAlphaSmooth) * 0.1;

            const dw = Math.min(vw * 0.56, 620);
            const dh = dw * (dragonSprite.h / dragonSprite.w);
            const localT = clamp((progress - 0.05) / 0.4, 0, 1);
            const dx = vw * 0.62 - localT * vw * 0.42;
            const dy = vh * 0.06 + Math.sin(time * 0.0012) * 10;
            const amp = reduced ? 0 : 22 + Math.min(18, Math.abs(velocity) * 0.55);

            ctx.save();
            ctx.globalAlpha = dragonAlphaSmooth;
            drawSlicedWave(
              ctx,
              dragonSprite.c,
              dragonSprite.w,
              dragonSprite.h,
              dx,
              dy,
              dw,
              dh,
              time,
              amp,
              0.15,
              false,
            );

            // Golden embers trailing from dragon tail
            if (!reduced && embers.length < 18 && Math.random() < 0.35) {
              embers.push({
                x: dx + dw * 0.86,
                y: dy + dh * 0.55 + (Math.random() - 0.5) * 28,
                vx: 0.9 + Math.random() * 1.4 + Math.max(0, velocity * 0.05),
                vy: (Math.random() - 0.5) * 0.8 - 0.25,
                r: 1.5 + Math.random() * 2.5,
                life: 0,
                max: 38 + Math.random() * 28,
              });
            }
            for (let i = embers.length - 1; i >= 0; i--) {
              const p = embers[i]!;
              p.x += p.vx;
              p.y += p.vy;
              p.life += 1;
              if (p.life >= p.max) {
                embers.splice(i, 1);
                continue;
              }
              const lifeAlpha = (1 - p.life / p.max) * dragonAlphaSmooth * 0.85;
              ctx.fillStyle = `rgba(196, 154, 85, ${lifeAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          } else if (!dragonCleared) {
            ctx.clearRect(0, 0, vw, vh);
            embers.length = 0;
            dragonAlphaSmooth = 0;
            dragonCleared = true;
          }
        }
      }

      // 2. Phượng Hoàng (progress: 0.38 -> 0.68)
      const phoenixWindow = fadeWindow(progress, 0.38, 0.68, 0.055);
      const phoenixCanvas = phoenixCanvasRef.current;
      if (phoenixCanvas) {
        const ctx = phoenixCanvas.getContext("2d");
        if (ctx) {
          if (phoenixWindow > 0.01 && phoenixSprite) {
            phoenixCleared = false;
            ctx.clearRect(0, 0, vw, vh);

            const targetAlpha = phoenixWindow * contentOverlapFactor;
            phoenixAlphaSmooth += (targetAlpha - phoenixAlphaSmooth) * 0.1;

            const pw = Math.min(vw * 0.52, 580);
            const ph = pw * (phoenixSprite.h / phoenixSprite.w);
            const localT = clamp((progress - 0.38) / 0.3, 0, 1);
            const px = vw * 0.58 - localT * vw * 0.36;
            const py = vh * 0.08 + Math.sin(time * 0.0016) * 14;
            const amp = reduced ? 0 : 18 + Math.min(14, Math.abs(velocity) * 0.45);

            ctx.save();
            ctx.globalAlpha = phoenixAlphaSmooth;
            drawSlicedWave(
              ctx,
              phoenixSprite.c,
              phoenixSprite.w,
              phoenixSprite.h,
              px,
              py,
              pw,
              ph,
              time,
              amp,
              0.17,
              true,
            );
            ctx.restore();
          } else if (!phoenixCleared) {
            ctx.clearRect(0, 0, vw, vh);
            phoenixAlphaSmooth = 0;
            phoenixCleared = true;
          }
        }
      }

      // 3. Rùa Vàng Kim Quy (progress: 0.65 -> 0.95)
      const turtleWindow = fadeWindow(progress, 0.65, 0.95, 0.055);
      const turtleWrap = turtleWrapRef.current;
      if (turtleWrap) {
        if (turtleWindow > 0.01) {
          const targetAlpha = turtleWindow * Math.max(0.32, contentOverlapFactor);
          turtleAlphaSmooth += (targetAlpha - turtleAlphaSmooth) * 0.1;

          const localT = clamp((progress - 0.65) / 0.3, 0, 1);
          // Slow 0.3x parallax drift along the lower corridor
          const tx = vw * 0.72 - localT * vw * 0.48 - (scroll % 400) * 0.03;
          const bob = reduced ? 0 : Math.sin(time * 0.0018) * 10;

          turtleWrap.style.opacity = turtleAlphaSmooth.toFixed(3);
          turtleWrap.style.transform = `translate3d(${tx.toFixed(1)}px, ${bob.toFixed(1)}px, 0)`;

          if (turtleGlowRef.current && !reduced) {
            const pulse = 0.45 + 0.35 * Math.sin(time * 0.0032);
            turtleGlowRef.current.style.opacity = pulse.toFixed(3);
          }
        } else if (turtleAlphaSmooth !== 0) {
          turtleAlphaSmooth = 0;
          turtleWrap.style.opacity = "0";
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncSizes);
      cancelDragon();
      cancelPhoenix();
    };
  }, [progressRef, velocityRef, scrollRef, trackRef]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      <canvas ref={dragonCanvasRef} className="absolute inset-0 h-full w-full" />
      <canvas ref={phoenixCanvasRef} className="absolute inset-0 h-full w-full" />

      {/* Rùa Vàng Kim Quy: low-corridor parallax with pulsing golden sword halo */}
      <div
        ref={turtleWrapRef}
        className="absolute bottom-[5vh] left-0 w-[min(36vw,340px)] will-change-transform"
        style={{ opacity: 0 }}
      >
        <div
          ref={turtleGlowRef}
          className="pointer-events-none absolute top-[6%] left-[38%] h-28 w-28 -translate-x-1/2 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,240,180,0.85) 0%, rgba(196,154,85,0.45) 45%, transparent 72%)",
          }}
        />
        <img
          src="/assets/rua-vang.png"
          alt=""
          className="relative z-10 h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]"
        />
        <svg viewBox="0 0 280 28" className="-mt-3 w-full text-gold opacity-45" aria-hidden>
          <path
            d="M4 18 Q 38 6, 72 16 T 140 15 T 208 17 T 276 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M24 24 Q 62 14, 100 22 T 180 21 T 256 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
        </svg>
      </div>
    </div>
  );
}
