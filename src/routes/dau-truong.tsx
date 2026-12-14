import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Award, CheckCircle2, Play } from "lucide-react";
import { useState, type CSSProperties } from "react";

import {
  ARENA_CARDS,
  GenreGuessGame,
  MatchHeritageGame,
  PassModal,
  QuizChallengeGame,
  SpeedInstrumentGame,
} from "@/components/heritage/ArenaGames";
import { HeritageHeader } from "@/components/heritage/Chrome";
import { DrumMotif } from "@/components/heritage/DrumMotif";
import { HeritageCursor } from "@/components/heritage/HeritageCursor";
import {
  CONQUER_SCORE,
  GAME_IDS,
  MAX_GAME_SCORE,
  conqueredCount,
  rankFor,
  totalScore,
  usePass,
  type GameId,
} from "@/lib/heritagePass";
import { useLocale, useUi } from "@/lib/i18n";

const title = "Đấu Trường Di Sản — Traditions Meets Modernity";
const description =
  "Đấu trường thử tài hiểu biết về âm nhạc truyền thống Việt Nam với 4 thử thách tương tác và Thẻ Di Sản 3D.";

export const Route = createFileRoute("/dau-truong")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Arena,
});

function Arena() {
  const pass = usePass();
  const locale = useLocale();
  const ui = useUi();
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [passOpen, setPassOpen] = useState(false);

  const total = totalScore(pass);
  const conquered = conqueredCount(pass);
  const rank = rankFor(total, locale);
  const activeMeta = ARENA_CARDS.find((c) => c.id === activeGame);
  const activeCopy = activeMeta ? ui.arena.cards[activeMeta.id] : undefined;

  return (
    <div
      className="heritage-surface relative min-h-screen overflow-hidden"
      style={{ "--t1": 1, "--t2": 1 } as CSSProperties}
    >
      <div className="heritage-aura pointer-events-none absolute inset-0" />
      <DrumMotif className="drum-turn pointer-events-none fixed top-1/2 left-1/2 h-[120vmin] -translate-x-1/2 -translate-y-1/2 text-gold opacity-10" />
      <HeritageHeader />

      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-28 pb-16">
        {activeGame === null ? (
          <>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs tracking-[0.35em] text-gold uppercase">{ui.arena.kicker}</p>
                <h1 className="mt-3 font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92] font-bold">
                  {ui.arena.titleStart}{" "}
                  <span className="text-gold italic">{ui.arena.titleAccent}</span>
                </h1>
              </div>

              <button
                type="button"
                data-cursor={ui.cursor.pass3d}
                onClick={() => setPassOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-ivory"
              >
                <Award className="h-4 w-4" />
                {ui.arena.viewPassBtn}
              </button>
            </div>

            <div className="mt-8 grid gap-4 rounded-2xl border border-gold/35 bg-charcoal/55 p-6 backdrop-blur-sm sm:grid-cols-3">
              <div>
                <p className="text-[11px] tracking-[0.2em] text-gold uppercase">
                  {ui.arena.totalScore}
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-ivory">
                  {total}{" "}
                  <span className="text-base font-normal opacity-60">
                    / {GAME_IDS.length * MAX_GAME_SCORE}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{ui.arena.rank}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-gold italic">{rank}</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.2em] text-gold uppercase">
                  {ui.arena.progress}
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-ivory">
                  {conquered}/{GAME_IDS.length}{" "}
                  <span className="text-sm font-normal opacity-70">
                    {ui.arena.gamesSuffix(CONQUER_SCORE)}
                  </span>
                </p>
              </div>
            </div>

            <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ARENA_CARDS.map((card) => {
                const best = pass.best[card.id] ?? 0;
                const isConquered = best >= CONQUER_SCORE;
                const Icon = card.icon;
                const cardCopy = ui.arena.cards[card.id];
                return (
                  <li
                    key={card.id}
                    className="group flex flex-col justify-between rounded-2xl border border-gold/40 bg-charcoal/50 p-5 transition-colors hover:border-gold hover:bg-charcoal/75"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-4xl text-gold">{card.num}</span>
                        <Icon className="h-5 w-5 text-gold/80" />
                      </div>
                      <h2 className="mt-4 font-display text-2xl font-bold text-ivory">
                        {cardCopy.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed opacity-80">{cardCopy.subtitle}</p>
                    </div>

                    <div className="mt-6 border-t border-gold/20 pt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="opacity-70">
                          {ui.arena.bestLabel} <strong className="text-ivory">{best}</strong>/
                          {MAX_GAME_SCORE}
                        </span>
                        {isConquered ? (
                          <span className="inline-flex items-center gap-1 font-medium text-gold">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {ui.arena.conquered}
                          </span>
                        ) : (
                          <span className="opacity-55">{ui.arena.notConquered}</span>
                        )}
                      </div>
                      <button
                        type="button"
                        data-cursor={ui.cursor.play}
                        onClick={() => setActiveGame(card.id)}
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold bg-gold/15 px-4 py-2.5 text-xs font-semibold tracking-wider text-gold uppercase transition-colors group-hover:bg-gold group-hover:text-charcoal"
                      >
                        <Play className="h-3.5 w-3.5" />
                        {best > 0 ? ui.arena.playAgain : ui.arena.start}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>

            <Link
              to="/"
              data-cursor={ui.cursor.explore}
              className="mt-10 inline-flex items-center gap-3 self-start rounded-full border border-gold/60 px-6 py-3 text-sm font-medium transition-colors hover:bg-gold hover:text-charcoal"
            >
              <ArrowLeft className="h-4 w-4" />
              {ui.arena.backToJourney}
            </Link>
          </>
        ) : (
          <div>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => setActiveGame(null)}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-gold uppercase hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {ui.arena.lobbyBack}
                </button>
                <h1 className="mt-2 font-display text-3xl font-bold text-ivory md:text-4xl">
                  {activeMeta?.num}. {activeCopy?.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setPassOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 text-xs font-medium text-gold transition-colors hover:bg-gold hover:text-charcoal"
              >
                <Award className="h-4 w-4" />
                {ui.arena.passShortBtn}
              </button>
            </div>

            {activeGame === "speed" && (
              <SpeedInstrumentGame
                onLobby={() => setActiveGame(null)}
                onOpenPass={() => setPassOpen(true)}
              />
            )}
            {activeGame === "genre" && (
              <GenreGuessGame
                onLobby={() => setActiveGame(null)}
                onOpenPass={() => setPassOpen(true)}
              />
            )}
            {activeGame === "match" && (
              <MatchHeritageGame
                onLobby={() => setActiveGame(null)}
                onOpenPass={() => setPassOpen(true)}
              />
            )}
            {activeGame === "quiz" && (
              <QuizChallengeGame
                onLobby={() => setActiveGame(null)}
                onOpenPass={() => setPassOpen(true)}
              />
            )}
          </div>
        )}
      </main>

      <PassModal open={passOpen} onClose={() => setPassOpen(false)} />
      <div aria-hidden className="paper-grain pointer-events-none absolute inset-0" />
      <HeritageCursor />
    </div>
  );
}
