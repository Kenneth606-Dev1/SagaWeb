import { useSyncExternalStore } from "react";

import { UI_COPY, type Locale } from "@/lib/i18n";

/** Scores, titles and browser storage behind the Thẻ Di Sản Số. */
export const GAME_IDS = ["speed", "genre", "match", "quiz"] as const;
export type GameId = (typeof GAME_IDS)[number];

export type PassState = {
  name: string;
  /** Best score per mini-game, 0..MAX_GAME_SCORE. */
  best: Partial<Record<GameId, number>>;
};

export const MAX_GAME_SCORE = 100;
/** A mini-game counts as conquered once its best score reaches this. */
export const CONQUER_SCORE = 50;
export const MAX_NAME_LENGTH = 28;

export const RANKS = [
  { min: 0, title: "Tân Binh Di Sản" },
  { min: 100, title: "Nghệ Nhân Tập Sự" },
  { min: 220, title: "Sứ Giả Giao Thoa" },
  { min: 340, title: "Bậc Thầy Cổ Kim" },
] as const;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function isGameId(value: unknown): value is GameId {
  return typeof value === "string" && (GAME_IDS as readonly string[]).includes(value);
}

/** Accumulated total: the best score of every mini-game added together. */
export function totalScore(state: PassState): number {
  return GAME_IDS.reduce((sum, id) => sum + (state.best[id] ?? 0), 0);
}

export function conqueredCount(state: PassState): number {
  return GAME_IDS.filter((id) => (state.best[id] ?? 0) >= CONQUER_SCORE).length;
}

function resolveLocale(locale: unknown): Locale {
  return locale === "en" || locale === "fr" ? locale : "vi";
}

export function rankFor(total: number, locale?: Locale | number): string {
  const titles = UI_COPY[resolveLocale(locale)].pass.ranks;
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (total >= RANKS[i]!.min) idx = i;
  }
  return titles[idx] ?? RANKS[0].title;
}

/** The next title and the points still missing, or null at the top title. */
export function nextRank(total: number, locale?: Locale): { title: string; missing: number } | null {
  const titles = UI_COPY[resolveLocale(locale)].pass.ranks;
  const idx = RANKS.findIndex((rank) => rank.min > total);
  if (idx === -1) return null;
  const next = RANKS[idx]!;
  return { title: titles[idx] ?? next.title, missing: next.min - total };
}

/** Keeps only the best score of each mini-game. */
export function recordScore(state: PassState, game: GameId, score: number): PassState {
  const value = clamp(Math.round(score), 0, MAX_GAME_SCORE);
  if (value <= (state.best[game] ?? 0)) return state;
  return { ...state, best: { ...state.best, [game]: value } };
}

/** Speed round: 6 for a right answer, up to 2 for speed, up to 3 for the streak. */
export function speedPoints(ctx: { secondsLeft: number; limit: number; combo: number }): number {
  const speed = Math.round(2 * clamp(ctx.secondsLeft / ctx.limit, 0, 1));
  return 6 + speed + clamp(ctx.combo - 1, 0, 3);
}

/** Matching board: starts at 100, loses 8 per wrong pair and 1 per 2 slow seconds. */
export function matchScore(ctx: { pairs: number; mistakes: number; seconds: number }): number {
  const slow = Math.max(0, Math.floor((ctx.seconds - ctx.pairs * 5) / 2));
  return clamp(MAX_GAME_SCORE - ctx.mistakes * 8 - slow, 10, MAX_GAME_SCORE);
}

const KEY = "heritage-pass-v1";
const EMPTY: PassState = { name: "", best: {} };

export function parsePass(raw: string | null): PassState {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return EMPTY;
    const record = data as Record<string, unknown>;
    const name = record["name"];
    const stored = record["best"];
    const best: PassState["best"] = {};
    if (typeof stored === "object" && stored !== null) {
      for (const id of GAME_IDS) {
        const value = (stored as Record<string, unknown>)[id];
        if (typeof value === "number" && Number.isFinite(value)) {
          best[id] = clamp(Math.round(value), 0, MAX_GAME_SCORE);
        }
      }
    }
    return { name: typeof name === "string" ? name.slice(0, MAX_NAME_LENGTH) : "", best };
  } catch {
    return EMPTY;
  }
}

let cachedRaw: string | null | undefined;
let cached: PassState = EMPTY;
const listeners = new Set<() => void>();

function snapshot(): PassState {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cached;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parsePass(raw);
  }
  return cached;
}

function commit(next: PassState) {
  if (next === cached) return;
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cached = next;
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    // Storage blocked: the pass still works until the page closes.
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** The visitor's pass, shared by both tabs and kept in this browser. */
export function usePass(): PassState {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export function setPassName(name: string) {
  commit({ ...snapshot(), name: name.slice(0, MAX_NAME_LENGTH) });
}

export function submitScore(game: GameId, score: number) {
  commit(recordScore(snapshot(), game, score));
}
