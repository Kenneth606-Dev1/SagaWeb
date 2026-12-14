import { Link } from "@tanstack/react-router";
import { Globe, MoveHorizontal } from "lucide-react";
import { useEffect, useState } from "react";

import { getMilestones } from "@/data/heritageTranslations";
import { LOCALES, LOCALE_LABELS, setLocale, useLocale, useUi } from "@/lib/i18n";

import { DrumMotif } from "./DrumMotif";
import { useJourney } from "./JourneyEngine";

const tab =
  "whitespace-nowrap rounded-full border border-transparent px-2.5 py-1.5 text-[11px] font-medium tracking-wide transition-colors sm:px-4 sm:text-sm";

export function LanguageSwitcher() {
  const locale = useLocale();
  const ui = useUi();

  return (
    <div
      role="group"
      aria-label={ui.header.langAria}
      className="flex shrink-0 items-center gap-0.5 rounded-full border border-line/50 p-1"
    >
      <Globe className="ml-1.5 mr-0.5 hidden h-3.5 w-3.5 opacity-70 sm:block" aria-hidden />
      {LOCALES.map((code) => {
        const active = locale === code;
        const meta = LOCALE_LABELS[code];
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            title={meta.name}
            className={`rounded-full px-2 py-1 text-[11px] font-semibold tracking-wider transition-colors sm:px-2.5 ${
              active
                ? "bg-gold text-charcoal"
                : "opacity-75 hover:bg-line/15 hover:opacity-100"
            }`}
          >
            {meta.code}
          </button>
        );
      })}
    </div>
  );
}

export function HeritageHeader() {
  const ui = useUi();

  return (
    <header className="fixed inset-x-0 top-0 z-50 grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 text-ink sm:gap-3 sm:px-8">
      <Link to="/" className="flex min-w-0 items-center gap-3" data-cursor={ui.cursor.explore}>
        <DrumMotif className="h-9 w-9 shrink-0 text-accent-ink" />
        <span className="hidden truncate font-display text-lg leading-none md:block">
          Traditions <span className="text-accent-ink italic">meets</span> Modernity
        </span>
      </Link>
      <div className="flex shrink-0 items-center gap-2">
        <nav
          aria-label={ui.header.navAria}
          className="flex shrink-0 items-center gap-1 rounded-full border border-line/50 p-1"
        >
          <Link
            to="/"
            className={tab}
            activeOptions={{ exact: true }}
            activeProps={{ className: "bg-crimson text-ivory" }}
            data-cursor={ui.cursor.explore}
          >
            {ui.header.journeyTab}
          </Link>
          <Link
            to="/dau-truong"
            className={tab}
            activeProps={{ className: "bg-crimson text-ivory" }}
            data-cursor={ui.cursor.explore}
          >
            {ui.header.arenaTab}
          </Link>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}

/** Temporary bottom hint guiding visitors to scroll or drag horizontally. */
export function ScrollHint() {
  const ui = useUi();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hide = () => setVisible(false);
    const timer = window.setTimeout(hide, 6500);
    window.addEventListener("wheel", hide, { passive: true, once: true });
    window.addEventListener("pointerdown", hide, { passive: true, once: true });
    window.addEventListener("keydown", hide, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", hide);
      window.removeEventListener("pointerdown", hide);
      window.removeEventListener("keydown", hide);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed bottom-16 left-1/2 z-40 -translate-x-1/2 transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-line/50 bg-surface/85 px-4 py-1.5 text-xs font-medium tracking-wide text-ink shadow-md backdrop-blur-sm">
        <MoveHorizontal className="h-3.5 w-3.5 shrink-0 text-accent-ink" aria-hidden />
        <span className="whitespace-nowrap">{ui.hero.scrollHint}</span>
      </div>
    </div>
  );
}

/** Mini scroll: live progress bar plus jump points for every chapter. */
export function Scrubber() {
  const { jumpTo, activeChapter } = useJourney();
  const locale = useLocale();
  const ui = useUi();
  const milestones = getMilestones(locale);

  return (
    <nav
      aria-label={ui.header.scrubberAria}
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-3 text-ink sm:px-8"
    >
      <div className="relative h-px bg-line/40">
        <div
          data-progress-fill
          className="absolute inset-x-0 -top-px h-[3px] origin-left scale-x-0 bg-gold"
        />
      </div>
      <ol className="mt-2 flex items-center justify-between gap-4 overflow-x-auto text-[11px] tracking-[0.14em] whitespace-nowrap uppercase [scrollbar-width:none]">
        {milestones.map((m) => {
          const on = m.id === activeChapter;
          return (
            <li key={m.id}>
              <button
                type="button"
                data-cursor={ui.cursor.explore}
                aria-current={on ? "step" : undefined}
                onClick={() => jumpTo(m.id)}
                className={`flex items-center gap-2 py-2 transition-opacity ${on ? "text-accent-ink" : "opacity-60 hover:opacity-100"}`}
              >
                <span className={`h-1.5 w-1.5 rotate-45 ${on ? "bg-gold" : "bg-line"}`} />
                {m.label}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
