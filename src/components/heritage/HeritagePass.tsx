import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Download } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { deliverFile } from "@/lib/download";
import {
  CONQUER_SCORE,
  GAME_IDS,
  MAX_NAME_LENGTH,
  conqueredCount,
  nextRank,
  rankFor,
  setPassName,
  totalScore,
  usePass,
} from "@/lib/heritagePass";
import { passFileName, renderPassPng } from "@/lib/passImage";
import { useLocale, useUi } from "@/lib/i18n";

import { DrumMotif } from "./DrumMotif";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** The hanging 3D pass: swings from its lanyard and tilts toward the pointer. */
export function HeritagePassCard({ sizeClass = "h-[min(46vh,27rem)]" }: { sizeClass?: string }) {
  const pass = usePass();
  const locale = useLocale();
  const ui = useUi();
  const total = totalScore(pass);
  const anchor = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  // Underdamped on purpose: the card overshoots and settles like something hanging.
  const sx = useSpring(px, { stiffness: 70, damping: 7, mass: 1.1 });
  const sy = useSpring(py, { stiffness: 90, damping: 12 });
  const rotateY = useTransform(sx, (v) => v * 24);
  const rotateX = useTransform(sy, (v) => v * -14);
  const rotateZ = useTransform(sx, (v) => v * -6);
  const holoX = useTransform(sx, (v) => 50 - v * 48);
  const holoY = useTransform(sy, (v) => 50 - v * 48);
  const holo = useMotionTemplate`${holoX}% ${holoY}%`;

  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      const el = anchor.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      px.set(clamp((e.clientX - (r.left + r.width / 2)) / Math.max(240, window.innerWidth * 0.3), -1, 1));
      py.set(clamp((e.clientY - (r.top + r.height * 0.6)) / Math.max(240, window.innerHeight * 0.4), -1, 1));
    };
    const rest = () => {
      px.set(0);
      py.set(0);
    };
    const up = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") rest();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", rest);
    };
  }, [px, py, reduced]);

  return (
    <div ref={anchor} className="flex justify-center [perspective:1100px]" data-testid="heritage-pass">
      <div className="pass-swing">
        <motion.div
          style={{ rotateX, rotateY, rotateZ, transformOrigin: "50% 0%" }}
          className="flex flex-col items-center [transform-style:preserve-3d]"
        >
          {/* Lanyard: pivot ring, bronze strap, clip. */}
          <span className="pass-metal h-4 w-4 rounded-full shadow-[0_2px_6px_var(--charcoal)]" />
          <span className="pass-metal -mt-1 h-[clamp(2.5rem,9vh,6rem)] w-3" />
          <span className="pass-metal relative z-10 -mb-3 h-6 w-12 rounded-md shadow-[0_3px_8px_var(--charcoal)]" />

          <div
            className={`relative isolate aspect-[5/7] ${sizeClass} overflow-hidden rounded-2xl border-2 border-gold bg-crimson text-ivory shadow-[0_40px_80px_-28px_var(--charcoal)]`}
          >
            <img
              src="/assets/trong-dong.png"
              alt=""
              aria-hidden
              className="pass-emboss pointer-events-none absolute -right-[38%] -bottom-[12%] h-[92%] w-auto max-w-none object-contain opacity-25 mix-blend-soft-light"
            />
            <span className="absolute top-3 left-1/2 h-2.5 w-14 -translate-x-1/2 rounded-full border border-gold bg-charcoal" />

            <div className="relative flex h-full flex-col p-[8%] pt-[14%]">
              <p className="text-[0.6rem] font-semibold tracking-[0.3em] text-gold uppercase">
                {ui.pass.cardKicker}
              </p>
              <p className="mt-1 font-display text-sm leading-tight">
                Traditions <span className="text-gold italic">meets</span> Modernity
              </p>

              <div className="mt-auto">
                <p className="text-[0.55rem] tracking-[0.25em] text-gold uppercase">
                  {ui.pass.holderLabel}
                </p>
                <p
                  data-testid="pass-name"
                  className="mt-1 font-display text-[clamp(1.25rem,3.4vh,2rem)] leading-[1.05] font-bold break-words"
                >
                  {pass.name.trim() || ui.pass.defaultName}
                </p>
                <p data-testid="pass-rank" className="pass-ink mt-1 font-display text-base italic">
                  {rankFor(total, locale)}
                </p>
              </div>

              <div className="mt-[8%] grid grid-cols-2 gap-3 border-t border-gold/60 pt-3">
                <div>
                  <p className="text-[0.5rem] tracking-[0.2em] text-gold uppercase">
                    {ui.pass.totalScoreLabel}
                  </p>
                  <p data-testid="pass-total" className="font-display text-3xl leading-none font-bold">
                    {total}
                  </p>
                </div>
                <div>
                  <p className="text-[0.5rem] tracking-[0.2em] text-gold uppercase">
                    {ui.pass.conqueredLabel}
                  </p>
                  <p className="font-display text-3xl leading-none font-bold">
                    {conqueredCount(pass)}/{GAME_IDS.length}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2.5 pl-1" aria-hidden>
                {GAME_IDS.map((id) => (
                  <span
                    key={id}
                    className={`h-2.5 w-2.5 rotate-45 border border-gold ${(pass.best[id] ?? 0) >= CONQUER_SCORE ? "pass-metal" : ""}`}
                  />
                ))}
              </div>
            </div>

            <motion.div
              aria-hidden
              style={{ backgroundPosition: holo }}
              className="pass-holo pointer-events-none absolute inset-0"
            />
            <motion.div
              aria-hidden
              style={{ backgroundPosition: holo }}
              className="pass-glare pointer-events-none absolute inset-0"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/** Name field, running totals and the PNG download for the pass. */
export function HeritagePassPanel() {
  const pass = usePass();
  const locale = useLocale();
  const ui = useUi();
  const inputId = useId();
  const total = totalScore(pass);
  const next = nextRank(total, locale);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const download = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await deliverFile(await renderPassPng(pass, locale), passFileName(pass.name));
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <label htmlFor={inputId} className="text-[11px] tracking-[0.25em] text-gold uppercase">
        {ui.pass.nameLabel}
      </label>
      <input
        id={inputId}
        type="text"
        value={pass.name}
        maxLength={MAX_NAME_LENGTH}
        autoComplete="name"
        placeholder={ui.pass.defaultName}
        onChange={(e) => setPassName(e.target.value)}
        className="mt-2 w-full cursor-text border-b-2 border-gold/60 bg-transparent py-2 font-display text-2xl outline-hidden select-text placeholder:opacity-40 focus-visible:border-gold"
      />
      <dl className="mt-4 grid grid-cols-[auto_auto_minmax(0,1fr)] gap-x-6 gap-y-1">
        <div>
          <dt className="text-[10px] tracking-[0.18em] uppercase opacity-70">
            {ui.pass.totalScoreLabel}
          </dt>
          <dd className="font-display text-3xl leading-tight">{total}</dd>
        </div>
        <div>
          <dt className="text-[10px] tracking-[0.18em] uppercase opacity-70">
            {ui.pass.conqueredLabel}
          </dt>
          <dd className="font-display text-3xl leading-tight">
            {conqueredCount(pass)}/{GAME_IDS.length}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[10px] tracking-[0.18em] uppercase opacity-70">{ui.pass.rankLabel}</dt>
          <dd className="font-display text-xl leading-tight text-gold italic">
            {rankFor(total, locale)}
          </dd>
        </div>
      </dl>
      <p className="mt-2 text-xs opacity-70">
        {next ? ui.pass.nextRankHint(next.missing, next.title) : ui.pass.topRankHint}
      </p>
      <button
        type="button"
        data-cursor={ui.cursor.download}
        onClick={download}
        disabled={busy}
        className="mt-4 inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-ivory disabled:opacity-60"
      >
        <Download className="h-4 w-4" />
        {ui.pass.downloadBtn}
      </button>
      {failed && (
        <p role="alert" className="mt-2 text-xs text-ivory">
          {ui.pass.downloadError}
        </p>
      )}
    </div>
  );
}
