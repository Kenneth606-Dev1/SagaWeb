import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Music,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import {
  instruments,
  stations,
  type Instrument,
} from "@/data/heritageData";
import {
  getChapters,
  getInstrumentClues,
  getInstrumentFamilies,
  getInstruments,
  getQuizQuestions,
  getStationClues,
  getStations,
} from "@/data/heritageTranslations";
import { useLocale, useUi, type Locale } from "@/lib/i18n";
import {
  CONQUER_SCORE,
  MAX_GAME_SCORE,
  matchScore,
  speedPoints,
  submitScore,
  type GameId,
} from "@/lib/heritagePass";

import { HeritagePassCard, HeritagePassPanel } from "./HeritagePass";
import { Illustration } from "./illustrations";

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = copy[i]!;
    const b = copy[j]!;
    copy[i] = b;
    copy[j] = a;
  }
  return copy;
}

function pickOptions<T extends { id: string }>(correct: T, pool: readonly T[], count = 4): T[] {
  const others = shuffle(pool.filter((x) => x.id !== correct.id)).slice(0, count - 1);
  return shuffle([correct, ...others]);
}

const familyLabel = (id: Instrument["family"], locale: Locale) =>
  getInstrumentFamilies(locale).find((f) => f.id === id)?.label ?? id;

const chapterLabel = (id: string, locale: Locale) =>
  getChapters(locale).find((c) => c.id === id)?.label ?? id;

export function PassModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ui = useUi();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={ui.arena.passModalAria}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-4xl items-center gap-8 overflow-y-auto rounded-2xl border border-gold/50 bg-charcoal p-6 text-ivory shadow-2xl md:grid-cols-2 md:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={ui.arena.closePassAria}
              className="absolute top-4 right-4 rounded-full border border-gold/40 p-2 text-ivory/80 transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex justify-center">
              <HeritagePassCard sizeClass="h-[min(52vh,27rem)]" />
            </div>
            <div>
              <p className="text-[11px] tracking-[0.3em] text-gold uppercase">
                {ui.arena.passModalKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold">
                {ui.arena.passModalTitleStart}{" "}
                <span className="text-gold italic">{ui.arena.passModalTitleAccent}</span>
              </h2>
              <div className="mt-5">
                <HeritagePassPanel />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function GameSummary({
  gameId,
  score,
  detail,
  onReplay,
  onLobby,
  onOpenPass,
}: {
  gameId: GameId;
  score: number;
  detail: string;
  onReplay: () => void;
  onLobby: () => void;
  onOpenPass: () => void;
}) {
  const ui = useUi();
  useEffect(() => {
    submitScore(gameId, score);
  }, [gameId, score]);

  const conquered = score >= CONQUER_SCORE;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-xl rounded-2xl border border-gold/50 bg-charcoal/80 p-8 text-center shadow-2xl backdrop-blur-sm"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-gold/15 text-gold">
        <Trophy className="h-7 w-7" />
      </div>
      <p className="mt-4 text-xs tracking-[0.3em] text-gold uppercase">
        {conquered ? ui.arena.summaryConquered : ui.arena.summaryCompleted}
      </p>
      <h2 className="mt-2 font-display text-5xl font-bold text-ivory">
        {score} <span className="text-xl font-normal text-gold">/ {MAX_GAME_SCORE}</span>
      </h2>
      <p className="mt-3 text-sm text-ivory/80">{detail}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onOpenPass}
          className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-ivory"
        >
          <Award className="h-4 w-4" />
          {ui.arena.viewPassBtn}
        </button>
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-charcoal"
        >
          <RotateCcw className="h-4 w-4" />
          {ui.arena.playAgain}
        </button>
        <button
          type="button"
          onClick={onLobby}
          className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-sm font-medium text-ivory/80 transition-colors hover:border-gold hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          {ui.arena.summaryBackLobby}
        </button>
      </div>
    </motion.div>
  );
}

const SPEED_LIMIT = 15;
const SPEED_ROUNDS = 10;

export function SpeedInstrumentGame({
  onLobby,
  onOpenPass,
}: {
  onLobby: () => void;
  onOpenPass: () => void;
}) {
  const locale = useLocale();
  const ui = useUi();
  const localizedInstruments = useMemo(() => getInstruments(locale), [locale]);
  const localizedClues = useMemo(() => getInstrumentClues(locale), [locale]);
  const instrumentById = useMemo(
    () => new Map(localizedInstruments.map((inst) => [inst.id, inst])),
    [localizedInstruments],
  );

  const [seed, setSeed] = useState(0);
  const rounds = useMemo(() => {
    void seed;
    return shuffle(instruments)
      .slice(0, SPEED_ROUNDS)
      .map((item) => ({
        itemId: item.id,
        optionIds: pickOptions(item, instruments, 4).map((o) => o.id),
      }));
  }, [seed]);

  const [index, setIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SPEED_LIMIT);
  const [picked, setPicked] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const currentRound = rounds[index];
  const currentItem = currentRound ? instrumentById.get(currentRound.itemId) : undefined;
  const currentOptions = currentRound
    ? currentRound.optionIds
        .map((id) => instrumentById.get(id))
        .filter((x): x is Instrument => Boolean(x))
    : [];
  const answered = picked !== null || timedOut;

  useEffect(() => {
    if (done || answered) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimedOut(true);
          setCombo(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [done, answered, index]);

  const choose = (optionId: string) => {
    if (answered || !currentItem) return;
    setPicked(optionId);
    if (optionId === currentItem.id) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setCorrectCount((c) => c + 1);
      setScore((s) => Math.min(MAX_GAME_SCORE, s + speedPoints({ secondsLeft, limit: SPEED_LIMIT, combo: nextCombo })));
    } else {
      setCombo(0);
    }
  };

  const next = () => {
    if (index + 1 >= rounds.length) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setSecondsLeft(SPEED_LIMIT);
    setPicked(null);
    setTimedOut(false);
  };

  const replay = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setSecondsLeft(SPEED_LIMIT);
    setPicked(null);
    setTimedOut(false);
    setCombo(0);
    setBestCombo(0);
    setCorrectCount(0);
    setScore(0);
    setDone(false);
  };

  if (done || !currentItem) {
    return (
      <GameSummary
        gameId="speed"
        score={score}
        detail={ui.arena.speed.summaryDetail(correctCount, rounds.length, bestCombo)}
        onReplay={replay}
        onLobby={onLobby}
        onOpenPass={onOpenPass}
      />
    );
  }

  const clue = localizedClues[currentItem.id];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gold/25 pb-4">
        <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase">
          <span className="text-gold">
            {ui.arena.speed.questionLabel(index + 1, rounds.length)}
          </span>
          <span className="opacity-40">·</span>
          <span>{ui.arena.speed.scoreLabel(score)}</span>
          {combo >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-crimson px-2.5 py-0.5 text-[11px] font-semibold text-ivory">
              <Flame className="h-3 w-3 text-gold" />
              Combo x{combo}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 font-display text-xl">
          <Clock className={`h-4 w-4 ${secondsLeft <= 5 ? "text-crimson" : "text-gold"}`} />
          <span className={secondsLeft <= 5 ? "text-crimson font-bold" : "text-ivory"}>
            {secondsLeft}s
          </span>
        </div>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-[260px_1fr]">
        <div className="mx-auto flex w-full max-w-[260px] shrink-0 flex-col items-center self-start rounded-2xl border border-gold/30 bg-charcoal/60 p-5">
          <div className="aspect-square w-full overflow-hidden rounded-xl border border-gold/25 bg-ivory">
            <Illustration id={currentItem.id} label={currentItem.name} />
          </div>
          <span className="mt-4 rounded-full border border-gold/40 px-3 py-1 text-[11px] tracking-[0.2em] text-gold uppercase">
            {familyLabel(currentItem.family, locale)}
          </span>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="text-[11px] tracking-[0.25em] text-gold uppercase">
              {ui.arena.speed.heading}
            </p>
            {clue && (
              <div className="mt-3 space-y-2 rounded-xl border border-gold/20 bg-charcoal/50 p-4 text-sm leading-relaxed">
                <p>
                  <span className="font-semibold text-gold">{ui.arena.speed.buildLabel}</span>
                  {clue.build}
                </p>
                <p className="opacity-85">
                  <span className="font-semibold text-gold">{ui.arena.speed.toneLabel}</span>
                  {clue.tone}
                </p>
              </div>
            )}

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {currentOptions.map((opt) => {
                const isCorrect = opt.id === currentItem.id;
                const isPicked = opt.id === picked;
                let cls =
                  "border-gold/35 bg-charcoal/55 hover:border-gold hover:bg-gold/10 text-ivory";
                if (answered) {
                  if (isCorrect) cls = "border-gold bg-gold/25 text-ivory";
                  else if (isPicked) cls = "border-crimson bg-crimson/35 text-ivory";
                  else cls = "border-ivory/15 bg-charcoal/30 opacity-50";
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={answered}
                    onClick={() => choose(opt.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${cls}`}
                  >
                    <span>{opt.name}</span>
                    {answered && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />}
                    {answered && isPicked && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-crimson" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 rounded-xl border border-gold/40 bg-charcoal/80 p-4"
            >
              <p className="text-xs leading-relaxed text-ivory/90">{currentItem.feature}</p>
              <p className="mt-2 text-xs text-gold">
                <Music className="mr-1.5 inline h-3.5 w-3.5" />
                {ui.arena.speed.mvLabel} <span className="font-semibold">{currentItem.work}</span> —{" "}
                {currentItem.artist}
              </p>
              <div className="mt-4 border-t border-gold/20 pt-3">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
                  {ui.arena.speed.compareHeading}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {currentOptions.map((opt) => {
                    const isCorrect = opt.id === currentItem.id;
                    const optClue = localizedClues[opt.id];
                    const summary = optClue ? optClue.build : opt.feature;
                    return (
                      <li
                        key={opt.id}
                        className={`rounded-lg px-2.5 py-1.5 text-xs leading-relaxed ${
                          isCorrect
                            ? "border border-gold/45 bg-gold/15 text-ivory"
                            : "bg-charcoal/40 text-ivory/75"
                        }`}
                      >
                        <span className={`font-semibold ${isCorrect ? "text-gold" : "text-ivory/90"}`}>
                          {opt.name}
                        </span>{" "}
                        <span className="text-[11px] text-gold/80">
                          ({familyLabel(opt.family, locale)})
                        </span>
                        {": "}
                        <span>{summary}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <button
                type="button"
                onClick={next}
                className="mt-4 rounded-full bg-gold px-5 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-ivory"
              >
                {index + 1 >= rounds.length ? ui.arena.speed.finishBtn : ui.arena.speed.nextBtn}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

const GENRE_ROUNDS = 10;

export function GenreGuessGame({
  onLobby,
  onOpenPass,
}: {
  onLobby: () => void;
  onOpenPass: () => void;
}) {
  const locale = useLocale();
  const ui = useUi();
  const localizedStations = useMemo(() => getStations(locale), [locale]);
  const localizedClues = useMemo(() => getStationClues(locale), [locale]);
  const stationById = useMemo(
    () => new Map(localizedStations.map((st) => [st.id, st])),
    [localizedStations],
  );

  const [seed, setSeed] = useState(0);
  const rounds = useMemo(() => {
    void seed;
    return shuffle(stations)
      .slice(0, GENRE_ROUNDS)
      .map((item) => ({
        itemId: item.id,
        optionIds: pickOptions(item, stations, 4).map((o) => o.id),
      }));
  }, [seed]);

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const currentRound = rounds[index];
  const currentItem = currentRound ? stationById.get(currentRound.itemId) : undefined;
  const currentOptions = currentRound
    ? currentRound.optionIds
        .map((id) => stationById.get(id))
        .filter((x): x is (typeof localizedStations)[number] => Boolean(x))
    : [];
  const answered = picked !== null;

  const choose = (id: string) => {
    if (answered || !currentItem) return;
    setPicked(id);
    if (id === currentItem.id) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (index + 1 >= rounds.length) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  };

  const replay = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setDone(false);
  };

  const score = Math.round((correctCount / rounds.length) * MAX_GAME_SCORE);

  if (done || !currentItem) {
    return (
      <GameSummary
        gameId="genre"
        score={score}
        detail={ui.arena.genre.summaryDetail(correctCount, rounds.length)}
        onReplay={replay}
        onLobby={onLobby}
        onOpenPass={onOpenPass}
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between border-b border-gold/25 pb-4 text-xs tracking-[0.2em] uppercase">
        <span className="text-gold">
          {ui.arena.genre.stationLabel(index + 1, rounds.length)}
        </span>
        <span>{ui.arena.genre.correctLabel(correctCount)}</span>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-[260px_1fr]">
        <div className="mx-auto flex w-full max-w-[260px] shrink-0 flex-col items-center self-start rounded-2xl border border-gold/30 bg-charcoal/60 p-5">
          <div className="aspect-square w-full overflow-hidden rounded-xl border border-gold/25 bg-ivory">
            <Illustration id={currentItem.id} label={currentItem.name} />
          </div>
          <span className="mt-4 rounded-full border border-gold/40 px-3 py-1 text-[11px] tracking-[0.2em] text-gold uppercase">
            {chapterLabel(currentItem.chapter, locale)}
          </span>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="text-[11px] tracking-[0.25em] text-gold uppercase">
              {ui.arena.genre.heading}
            </p>
            <div className="mt-3 rounded-xl border border-gold/20 bg-charcoal/50 p-4 text-sm leading-relaxed">
              <span className="font-semibold text-gold">{ui.arena.genre.clueLabel}</span>
              {localizedClues[currentItem.id]}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {currentOptions.map((opt) => {
                const isCorrect = opt.id === currentItem.id;
                const isPicked = opt.id === picked;
                let cls =
                  "border-gold/35 bg-charcoal/55 hover:border-gold hover:bg-gold/10 text-ivory";
                if (answered) {
                  if (isCorrect) cls = "border-gold bg-gold/25 text-ivory";
                  else if (isPicked) cls = "border-crimson bg-crimson/35 text-ivory";
                  else cls = "border-ivory/15 bg-charcoal/30 opacity-50";
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={answered}
                    onClick={() => choose(opt.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${cls}`}
                  >
                    <span>{opt.name}</span>
                    {answered && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />}
                    {answered && isPicked && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-crimson" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 rounded-xl border border-gold/40 bg-charcoal/80 p-4"
            >
              <p className="text-xs leading-relaxed text-ivory/90">{currentItem.feature}</p>
              <p className="mt-2 text-xs text-gold">
                <Music className="mr-1.5 inline h-3.5 w-3.5" />
                {ui.arena.genre.mvLabel} <span className="font-semibold">{currentItem.work}</span> —{" "}
                {currentItem.artist}
              </p>
              <button
                type="button"
                onClick={next}
                className="mt-4 rounded-full bg-gold px-5 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-ivory"
              >
                {index + 1 >= rounds.length ? ui.arena.genre.finishBtn : ui.arena.genre.nextBtn}
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

type MatchMode = "instruments" | "stations";

type MatchPair = {
  id: string;
  leftTitle: string;
  rightTitle: string;
  rightSub: string;
  illustrationId?: string;
};

const MATCH_COUNT = 5;

export function MatchHeritageGame({
  onLobby,
  onOpenPass,
}: {
  onLobby: () => void;
  onOpenPass: () => void;
}) {
  const locale = useLocale();
  const ui = useUi();
  const [mode, setMode] = useState<MatchMode>("instruments");
  const [seed, setSeed] = useState(0);

  const { leftIds, rightIds } = useMemo(() => {
    void seed;
    const poolIds = (mode === "instruments" ? instruments : stations).map((x) => x.id);
    const pickedIds = shuffle(poolIds).slice(0, MATCH_COUNT);
    return {
      leftIds: shuffle(pickedIds),
      rightIds: shuffle(pickedIds),
    };
  }, [mode, seed]);

  const { leftCards, rightCards } = useMemo(() => {
    const localizedInstruments = getInstruments(locale);
    const localizedStations = getStations(locale);
    const localizedClues = getInstrumentClues(locale);
    const pairById = new Map<string, MatchPair>();

    if (mode === "instruments") {
      for (const inst of localizedInstruments) {
        pairById.set(inst.id, {
          id: inst.id,
          leftTitle: inst.name,
          rightTitle: familyLabel(inst.family, locale),
          rightSub: localizedClues[inst.id]?.tone ?? inst.work,
          illustrationId: inst.id,
        });
      }
    } else {
      for (const st of localizedStations) {
        pairById.set(st.id, {
          id: st.id,
          leftTitle: st.name,
          rightTitle: chapterLabel(st.chapter, locale),
          rightSub: st.work,
          illustrationId: st.id,
        });
      }
    }

    return {
      leftCards: leftIds.map((id) => pairById.get(id)).filter((x): x is MatchPair => Boolean(x)),
      rightCards: rightIds.map((id) => pairById.get(id)).filter((x): x is MatchPair => Boolean(x)),
    };
  }, [leftIds, rightIds, mode, locale]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [moves, setMoves] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [done, seed, mode]);

  const resetBoard = (nextMode: MatchMode) => {
    setMode(nextMode);
    setSeed((s) => s + 1);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatched([]);
    setWrongFlash(false);
    setMoves(0);
    setMistakes(0);
    setSeconds(0);
    setDone(false);
  };

  const tryPair = (leftId: string | null, rightId: string | null) => {
    if (!leftId || !rightId) return;
    setMoves((m) => m + 1);
    if (leftId === rightId) {
      const nextMatched = [...matched, leftId];
      setMatched(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      if (nextMatched.length >= MATCH_COUNT) {
        setDone(true);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongFlash(true);
      window.setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
        setWrongFlash(false);
      }, 450);
    }
  };

  const pickLeft = (id: string) => {
    if (matched.includes(id) || wrongFlash) return;
    setSelectedLeft(id);
    tryPair(id, selectedRight);
  };

  const pickRight = (id: string) => {
    if (matched.includes(id) || wrongFlash) return;
    setSelectedRight(id);
    tryPair(selectedLeft, id);
  };

  const score = matchScore({ pairs: MATCH_COUNT, mistakes, seconds });

  if (done) {
    return (
      <GameSummary
        gameId="match"
        score={score}
        detail={ui.arena.match.summaryDetail(MATCH_COUNT, seconds, moves, mistakes)}
        onReplay={() => resetBoard(mode)}
        onLobby={onLobby}
        onOpenPass={onOpenPass}
      />
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gold/25 pb-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => resetBoard("instruments")}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              mode === "instruments"
                ? "bg-gold text-charcoal"
                : "border border-gold/40 text-ivory/80 hover:border-gold"
            }`}
          >
            {ui.arena.match.modeInstruments}
          </button>
          <button
            type="button"
            onClick={() => resetBoard("stations")}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              mode === "stations"
                ? "bg-gold text-charcoal"
                : "border border-gold/40 text-ivory/80 hover:border-gold"
            }`}
          >
            {ui.arena.match.modeStations}
          </button>
        </div>
        <div className="flex items-center gap-4 text-xs tracking-[0.15em] uppercase">
          <span>
            {ui.arena.match.matchedLabel}{" "}
            <strong className="text-gold">
              {matched.length}/{MATCH_COUNT}
            </strong>
          </span>
          <span>{ui.arena.match.movesLabel(moves)}</span>
          <span className="inline-flex items-center gap-1 text-gold">
            <Clock className="h-3.5 w-3.5" />
            {seconds}s
          </span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-[11px] tracking-[0.25em] text-gold uppercase">
            {mode === "instruments" ? ui.arena.match.leftInstruments : ui.arena.match.leftStations}
          </p>
          {leftCards.map((card) => {
            const isMatched = matched.includes(card.id);
            const isSelected = selectedLeft === card.id;
            return (
              <motion.button
                key={card.id}
                type="button"
                layout
                disabled={isMatched}
                onClick={() => pickLeft(card.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-4 text-left transition-all ${
                  isMatched
                    ? "border-gold/30 bg-gold/10 text-gold opacity-60"
                    : isSelected
                      ? wrongFlash
                        ? "border-crimson bg-crimson/30 text-ivory"
                        : "border-gold bg-gold/20 text-ivory shadow-[0_0_24px_rgba(196,154,85,0.4)]"
                      : "border-gold/30 bg-charcoal/55 text-ivory hover:border-gold"
                }`}
              >
                <span className="font-display text-lg font-medium">{card.leftTitle}</span>
                {isMatched && <CheckCircle2 className="h-4 w-4 text-gold" />}
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-3">
          <p className="text-[11px] tracking-[0.25em] text-gold uppercase">
            {mode === "instruments" ? ui.arena.match.rightInstruments : ui.arena.match.rightStations}
          </p>
          {rightCards.map((card) => {
            const isMatched = matched.includes(card.id);
            const isSelected = selectedRight === card.id;
            return (
              <motion.button
                key={card.id}
                type="button"
                layout
                disabled={isMatched}
                onClick={() => pickRight(card.id)}
                className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-all ${
                  isMatched
                    ? "border-gold/30 bg-gold/10 text-gold opacity-60"
                    : isSelected
                      ? wrongFlash
                        ? "border-crimson bg-crimson/30 text-ivory"
                        : "border-gold bg-gold/20 text-ivory shadow-[0_0_24px_rgba(196,154,85,0.4)]"
                      : "border-gold/30 bg-charcoal/55 text-ivory hover:border-gold"
                }`}
              >
                {card.illustrationId && (
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-gold/20 bg-charcoal/70 p-1">
                    <Illustration id={card.illustrationId} label={card.rightTitle} />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                    {card.rightTitle}
                  </p>
                  <p className="truncate text-xs opacity-80">{card.rightSub}</p>
                </div>
                {isMatched && <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function QuizChallengeGame({
  onLobby,
  onOpenPass,
}: {
  onLobby: () => void;
  onOpenPass: () => void;
}) {
  const locale = useLocale();
  const ui = useUi();
  const questions = useMemo(() => getQuizQuestions(locale), [locale]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const current = questions[index];
  const answered = picked !== null;

  const choose = (optIdx: number) => {
    if (answered || !current) return;
    setPicked(optIdx);
    if (optIdx === current.answer) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  };

  const replay = () => {
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setDone(false);
  };

  const score = Math.round((correctCount / questions.length) * MAX_GAME_SCORE);

  if (done || !current) {
    return (
      <GameSummary
        gameId="quiz"
        score={score}
        detail={ui.arena.quiz.summaryDetail(correctCount, questions.length)}
        onReplay={replay}
        onLobby={onLobby}
        onOpenPass={onOpenPass}
      />
    );
  }

  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs tracking-[0.2em] uppercase">
          <span className="text-gold">
            {ui.arena.quiz.questionLabel(index + 1, questions.length)}
          </span>
          <span>{ui.arena.quiz.correctLabel(correctCount)}</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ivory/15">
          <div
            className="h-full bg-gold transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-gold/30 bg-charcoal/60 p-6 md:p-8">
        <p className="text-[11px] tracking-[0.25em] text-gold uppercase">
          {current.topic || ui.arena.quiz.heading}
        </p>
        <h2 className="mt-3 font-display text-2xl leading-snug font-semibold text-ivory">
          {current.question}
        </h2>

        <div className="mt-6 space-y-3">
          {current.options.map((opt, idx) => {
            const isCorrect = idx === current.answer;
            const isPicked = idx === picked;
            let cls =
              "border-gold/35 bg-charcoal/55 hover:border-gold hover:bg-gold/10 text-ivory";
            if (answered) {
              if (isCorrect) cls = "border-gold bg-gold/25 text-ivory";
              else if (isPicked) cls = "border-crimson bg-crimson/35 text-ivory";
              else cls = "border-ivory/15 bg-charcoal/30 opacity-50";
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={answered}
                onClick={() => choose(idx)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm transition-all ${cls}`}
              >
                <span>{opt}</span>
                {answered && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />}
                {answered && isPicked && !isCorrect && (
                  <XCircle className="h-4 w-4 shrink-0 text-crimson" />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-xl border border-gold/40 bg-charcoal/80 p-4"
          >
            <p className="text-xs leading-relaxed text-ivory/90">{current.explain}</p>
            <button
              type="button"
              onClick={next}
              className="mt-4 rounded-full bg-gold px-5 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-ivory"
            >
              {index + 1 >= questions.length ? ui.arena.quiz.finishBtn : ui.arena.quiz.nextBtn}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export const ARENA_CARDS: Array<{
  id: GameId;
  num: string;
  title: string;
  subtitle: string;
  icon: typeof Sparkles;
}> = [
  {
    id: "speed",
    num: "01",
    title: "Nhận diện nhạc cụ",
    subtitle: "Đọc gợi ý cấu tạo & bộ nhạc cụ, chọn nhanh trong 15 giây để giữ chuỗi Combo.",
    icon: Flame,
  },
  {
    id: "genre",
    num: "02",
    title: "Đoán loại hình âm nhạc",
    subtitle: "Từ nét diễn xướng và vùng miền, gọi tên đúng 1 trong 11 di sản cổ truyền.",
    icon: Music,
  },
  {
    id: "match",
    num: "03",
    title: "Ghép đôi di sản",
    subtitle: "Hai chế độ nối cặp: Nhạc cụ ↔ Hình & Bộ hoặc Loại hình ↔ Vùng miền.",
    icon: Layers,
  },
  {
    id: "quiz",
    num: "04",
    title: "Thử thách kiến thức",
    subtitle: "10 câu trắc nghiệm về lịch sử, nhạc khí và những MV giao thoa đương đại.",
    icon: Sparkles,
  },
];
