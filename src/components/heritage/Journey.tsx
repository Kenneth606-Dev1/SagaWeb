import { Link } from "@tanstack/react-router";
import { ArrowRight, Info, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import { type Chapter, type HeritageItem } from "@/data/heritageData";
import {
  getChapters,
  getInstrumentFamilies,
  getInstruments,
  getStations,
} from "@/data/heritageTranslations";
import { useLocale, useUi } from "@/lib/i18n";

import { HeritageHeader, ScrollHint, Scrubber } from "./Chrome";
import { SacredGuardians } from "./SacredGuardians";

import { CloudMotif, DrumMotif, HeroDrumVector } from "./DrumMotif";
import { HeritagePassCard, HeritagePassPanel } from "./HeritagePass";
import { Illustration } from "./illustrations";
import { JourneyEngine, useJourney } from "./JourneyEngine";
import { InfoModal } from "./InfoModal";
import { MvModal } from "./MvModal";

type Watch = (item: HeritageItem) => void;
type Inform = (item: HeritageItem) => void;

function Backdrop() {
  return (
    <div className="relative h-full w-[1200vw] text-line opacity-[0.11]">
      {Array.from({ length: 16 }, (_, i) => {
        // Alternate drums and clouds, high and low, so they drift past unevenly.
        const drum = i % 2 === 0;
        const top = drum ? (i % 4 === 0 ? "-12vh" : "38vh") : i % 4 === 1 ? "58vh" : "14vh";
        return (
          <div key={i} className="absolute" style={{ left: `${i * 72 + (drum ? 62 : 20)}vw`, top }}>
            {drum ? (
              <DrumMotif className="aspect-square h-[70vh]" />
            ) : (
              <CloudMotif className="h-[22vh]" />
            )}
          </div>
        );
      })}
    </div>
  );
}

function HeroDongSonDrum() {
  const { velocityRef } = useJourney();
  const inertiaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let angle = 0;
    let raf = 0;
    const tick = () => {
      const v = velocityRef.current;
      if (Math.abs(v) > 0.05 && inertiaRef.current) {
        angle += v * 0.045;
        inertiaRef.current.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [velocityRef]);

  return (
    <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 aspect-square h-[min(86%,66vh,86vw)] -translate-x-1/2 -translate-y-1/2">
      <div ref={inertiaRef} className="h-full w-full will-change-transform">
        <HeroDrumVector
          className="h-full w-full will-change-transform"
          style={{ animation: "ill-spin 70s linear infinite" }}
        />
      </div>
    </div>
  );
}

function Hero() {
  const { jumpTo } = useJourney();
  const locale = useLocale();
  const ui = useUi();
  const stations = getStations(locale);
  const instruments = getInstruments(locale);
  return (
    <section
      data-chapter="khai-mac"
      data-anchor="khai-mac"
      className="relative w-screen shrink-0 overflow-hidden sm:w-[112vw]"
    >
      <div className="absolute inset-y-0 left-0 w-screen">
        <HeroDongSonDrum />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.9 }}
          className="absolute top-[6vh] left-5 z-20 max-w-[15rem] sm:top-[5vh] sm:left-[5vw] sm:max-w-xs"
        >
          <p className="text-[11px] tracking-[0.3em] text-accent-ink uppercase">
            {ui.hero.kicker}
          </p>
          <p className="mt-3 font-display text-xl leading-snug sm:text-2xl">
            {ui.hero.subtitle}
          </p>
          <button
            type="button"
            data-cursor={ui.cursor.explore}
            onClick={() => jumpTo("bac-bo")}
            className="mt-5 inline-flex items-center gap-3 rounded-full bg-crimson px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-charcoal"
          >
            {ui.hero.cta}
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.9 }}
          className="absolute top-[5vh] right-[5vw] z-20 hidden gap-8 text-right md:flex"
        >
          {[
            [String(stations.length), ui.hero.statArtForms],
            [String(instruments.length), ui.hero.statInstruments],
            [String(stations.length + instruments.length), ui.hero.statMvs],
          ].map(([n, label]) => (
            <div key={label}>
              <dd className="font-display text-4xl leading-none">{n}</dd>
              <dt className="mt-1 text-[11px] tracking-[0.18em] uppercase opacity-70">{label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
      <div
        data-parallax="0.12"
        className="pointer-events-none absolute bottom-[2vh] left-[3vw] z-10 max-w-[94vw] will-change-transform"
      >
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display leading-[0.84] font-black whitespace-nowrap"
        >
          <span className="block pl-[0.5vw] text-[clamp(1.6rem,4.5vw,4.5rem)] font-medium text-accent-ink italic">
            meets modernity
          </span>
          <span className="block text-[clamp(3.6rem,13vw,13.2rem)] tracking-tight uppercase">
            Traditions
          </span>
        </motion.h1>
      </div>
    </section>
  );
}

function Gate({ chapter }: { chapter: Chapter }) {
  const ui = useUi();
  return (
    <header className="flex w-[min(96vw,56rem)] shrink-0 flex-col justify-center px-[6vw]">
      <div data-parallax="0.2" className="will-change-transform">
        <p className="flex items-center gap-4 text-xs tracking-[0.35em] text-accent-ink uppercase">
          <span className="h-px w-14 bg-line" />
          {ui.journey.chapterPrefix} {chapter.index}
        </p>
        <h2 className="mt-5 font-display text-[clamp(3.2rem,9.5vw,9.5rem)] leading-[0.92] font-bold">
          {chapter.titleLines.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-6 max-w-sm text-sm leading-relaxed opacity-75">{chapter.intro}</p>
      </div>
    </header>
  );
}

function StationCard({
  item,
  high,
  onWatch,
  onInfo,
}: {
  item: HeritageItem;
  high: boolean;
  onWatch: Watch;
  onInfo: Inform;
}) {
  const ui = useUi();
  return (
    <article
      data-station
      className={`relative z-[15] w-[min(82vw,23rem)] shrink-0 self-center ${high ? "-translate-y-[5vh]" : "translate-y-[5vh]"}`}
    >
      <div
        data-skew
        className="group overflow-hidden rounded-2xl border border-line/50 shadow-[0_24px_60px_-30px_var(--charcoal)] will-change-transform"
      >
        <div className="h-[clamp(9rem,27vh,19rem)] overflow-hidden border-b border-line/40 bg-ivory">
          <div data-parallax="-0.05" className="-ml-[8%] h-full w-[116%] will-change-transform">
            <Illustration id={item.id} label={item.name} />
          </div>
        </div>
        <div className="bg-surface/85 p-5 sm:p-6">
          <p className="text-[11px] tracking-[0.3em] text-accent-ink uppercase">
            {ui.journey.stationPrefix} {item.code}
          </p>
          <h3 className="mt-1 font-display text-2xl leading-tight">{item.name}</h3>
          <p className="mt-2 text-sm font-medium">{item.work}</p>
          <p className="text-xs opacity-70">{item.artist}</p>
          <p className="mt-2 text-[13px] leading-relaxed opacity-80">{item.feature}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-cursor={ui.cursor.watchMv}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium tracking-wide transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
              onClick={() => onWatch(item)}
            >
              <Play className="h-3.5 w-3.5" />
              {ui.journey.watchMvBtn}
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium tracking-wide transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
              onClick={() => onInfo(item)}
            >
              <Info className="h-3.5 w-3.5" />
              Thông tin
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function ChapterSection({ chapter, onWatch, onInfo }: { chapter: Chapter; onWatch: Watch; onInfo: Inform }) {
  const locale = useLocale();
  const items = getStations(locale).filter((s) => s.chapter === chapter.id);
  return (
    <section
      data-chapter={chapter.id}
      data-anchor={chapter.id}
      data-zone={chapter.zone}
      aria-label={chapter.titleLines.join(" ")}
      className="flex shrink-0 items-stretch gap-[clamp(3.5rem,10vw,11rem)] pr-[clamp(3.5rem,10vw,11rem)]"
    >
      <Gate chapter={chapter} />
      {items.map((item, i) => (
        <StationCard key={item.id} item={item} high={i % 2 === 0} onWatch={onWatch} onInfo={onInfo} />
      ))}
    </section>
  );
}

function InstrumentHall({ onWatch, onInfo }: { onWatch: Watch; onInfo: Inform }) {
  const { jumpTo } = useJourney();
  const locale = useLocale();
  const ui = useUi();
  const instrumentFamilies = getInstrumentFamilies(locale);
  const instruments = getInstruments(locale);
  const [line1, line2, line3] = ui.journey.instrumentHallLines;

  return (
    <section
      data-chapter="nhac-cu"
      data-anchor="nhac-cu"
      aria-label={ui.journey.instrumentHallAria}
      className="flex shrink-0 items-stretch gap-[clamp(2rem,4vw,4.5rem)] pr-[8vw]"
    >
      <header className="flex w-[min(96vw,54rem)] shrink-0 flex-col justify-center px-[6vw]">
        <div data-parallax="0.2" className="will-change-transform">
          <p className="flex items-center gap-4 text-xs tracking-[0.35em] text-accent-ink uppercase">
            <span className="h-px w-14 bg-line" />
            {ui.journey.partTwo}
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.8rem,8vw,8rem)] leading-[0.92] font-bold">
            <span className="block whitespace-nowrap">{line1}</span>
            <span className="block whitespace-nowrap text-accent-ink italic">{line2}</span>
            <span className="block whitespace-nowrap">{line3}</span>
          </h2>
          <div className="mt-7 flex flex-wrap gap-2">
            {instrumentFamilies.map((f) => (
              <button
                key={f.id}
                type="button"
                data-cursor={ui.cursor.explore}
                onClick={() => jumpTo(f.first)}
                className="rounded-full border border-line px-4 py-2 text-xs tracking-wide transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
              >
                {f.label} <span className="opacity-70">({f.range})</span>
              </button>
            ))}
          </div>
        </div>
      </header>
      {instruments.map((item, i) => (
        <article
          key={item.id}
          data-anchor={item.id}
          data-station
          className={`relative z-[15] w-[min(72vw,17rem)] shrink-0 self-center ${i % 2 === 0 ? "-translate-y-[2.5vh]" : "translate-y-[2.5vh]"}`}
        >
          <div
            data-skew
            className="group rounded-2xl border border-line/40 bg-surface/90 p-5 transition-[border-color,box-shadow] duration-500 will-change-transform hover:border-gold hover:shadow-[0_0_0_1px_var(--gold),0_0_50px_-8px_var(--gold)] sm:p-6"
          >
            <p className="font-display text-6xl leading-none text-accent-ink/90">{item.code}</p>
            <div className="mt-3 h-[clamp(7rem,21vh,15rem)] overflow-hidden rounded-xl border border-line/60 bg-ivory">
              <Illustration id={item.id} label={item.name} />
            </div>
            <h3 className="mt-4 font-display text-xl leading-tight">{item.name}</h3>
            <p className="mt-1 text-sm font-medium">{item.work}</p>
            <p className="text-xs opacity-70">{item.artist}</p>
            <p className="mt-2 text-xs leading-relaxed opacity-80">{item.feature}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-cursor={ui.cursor.watchMv}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium tracking-wide transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                onClick={() => onWatch(item)}
              >
                <Play className="h-3.5 w-3.5" />
                {ui.journey.watchMvBtn}
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium tracking-wide transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                onClick={() => onInfo(item)}
              >
                <Info className="h-3.5 w-3.5" />
                Thông tin
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function Finale() {
  const ui = useUi();
  return (
    <section
      data-chapter="the-di-san"
      data-anchor="the-di-san"
      aria-label={ui.journey.finaleAria}
      className="relative z-[15] grid w-screen shrink-0 content-center items-center gap-6 px-[7vw] py-4 md:grid-cols-2 md:gap-8"
    >
      <div>
        <p className="text-xs tracking-[0.35em] text-gold uppercase">{ui.journey.finaleKicker}</p>
        <h2 className="mt-3 font-display text-[clamp(2.1rem,6vw,5.5rem)] leading-[0.95] font-bold">
          {ui.journey.finaleTitleStart}{" "}
          <span className="text-gold italic">{ui.journey.finaleTitleAccent}</span>
        </h2>
        <div className="mt-4 md:mt-5">
          <HeritagePassPanel />
        </div>
        <Link
          to="/dau-truong"
          data-cursor={ui.cursor.explore}
          className="mt-4 inline-flex items-center gap-3 rounded-full border border-gold/60 px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-charcoal md:mt-5"
        >
          {ui.journey.enterArenaBtn}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="flex justify-center">
        <HeritagePassCard sizeClass="h-[min(34vh,18rem)] md:h-[min(52vh,30rem)]" />
      </div>
    </section>
  );
}

function Track({ onWatch, onInfo }: { onWatch: Watch; onInfo: Inform }) {
  const locale = useLocale();
  const chapters = getChapters(locale);
  return (
    <>
      <Hero />
      {chapters.map((c) => (
        <ChapterSection key={c.id} chapter={c} onWatch={onWatch} onInfo={onInfo} />
      ))}
      <InstrumentHall onWatch={onWatch} onInfo={onInfo} />
      <Finale />
    </>
  );
}

function Modal({ item, onClose }: { item: HeritageItem | null; onClose: () => void }) {
  const { setLocked } = useJourney();
  // The scroll behind stays frozen while a video is open.
  useEffect(() => {
    setLocked(item !== null);
  }, [item, setLocked]);
  return <MvModal item={item} onClose={onClose} />;
}

function Information({ item, onClose }: { item: HeritageItem | null; onClose: () => void }) {
  const { setLocked } = useJourney();
  useEffect(() => {
    setLocked(item !== null);
  }, [item, setLocked]);
  return <InfoModal item={item} onClose={onClose} />;
}

export function Journey() {
  const [watching, setWatching] = useState<HeritageItem | null>(null);
  const [informing, setInforming] = useState<HeritageItem | null>(null);
  const close = useCallback(() => setWatching(null), []);
  const closeInfo = useCallback(() => setInforming(null), []);
  return (
    <>
      <JourneyEngine
        backdrop={<Backdrop />}
        chrome={
          <>
            <SacredGuardians />
            <HeritageHeader />
            <ScrollHint />
            <Scrubber />
            <Modal item={watching} onClose={close} />
            <Information item={informing} onClose={closeInfo} />
          </>
        }
      >
        <Track onWatch={setWatching} onInfo={setInforming} />
      </JourneyEngine>
    </>
  );
}
