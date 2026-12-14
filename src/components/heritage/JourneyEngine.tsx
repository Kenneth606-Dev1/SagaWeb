import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

import { useUi } from "@/lib/i18n";

type Journey = {
  /** 0 → 1 position along the track, updated every frame. */
  progressRef: RefObject<number>;
  /** Pixels moved in the last frame (signed), updated every frame. */
  velocityRef: RefObject<number>;
  /** Pixels scrolled along the track, updated every frame. */
  scrollRef: RefObject<number>;
  /** The moving track element, for effects that measure what sits on it. */
  trackRef: RefObject<HTMLDivElement | null>;
  jumpTo: (anchor: string) => void;
  setLocked: (locked: boolean) => void;
  activeChapter: string;
};

const JourneyContext = createContext<Journey | null>(null);

export function useJourney(): Journey {
  const ctx = useContext(JourneyContext);
  if (!ctx) throw new Error("useJourney must be used inside <JourneyEngine>");
  return ctx;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Layout offset of el inside root, ignoring transforms. */
function offsetWithin(el: HTMLElement, root: HTMLElement): number {
  let x = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    node = node.offsetParent as HTMLElement | null;
  }
  return x;
}

type Props = {
  /** Sections laid out on the horizontal track. */
  children: ReactNode;
  /** Slow parallax layer behind the track. */
  backdrop?: ReactNode;
  /** Fixed chrome (header, scrubber) that needs the journey context. */
  chrome?: ReactNode;
};

export function JourneyEngine({ children, backdrop, chrome }: Props) {
  const ui = useUi();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const velocityRef = useRef(0);
  const scrollRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState("khai-mac");
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const state = useRef({
    target: 0,
    current: 0,
    max: 0,
    vw: 0,
    width: 0,
    locked: false,
    dirty: true,
    skew: 0,
    isDark: false,
    active: "khai-mac",
    suppressClick: false,
    parallax: [] as { el: HTMLElement; off: number; k: number }[],
    skews: [] as HTMLElement[],
    chapters: [] as { id: string; off: number }[],
    fill: null as HTMLElement | null,
  });

  const jumpTo = useCallback((anchor: string) => {
    const track = trackRef.current;
    const el = track?.querySelector<HTMLElement>(`[data-anchor="${anchor}"]`);
    if (!track || !el) return;
    const st = state.current;
    st.target = clamp(offsetWithin(el, track), 0, st.max);
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    state.current.locked = locked;
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    const st = state.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      st.vw = window.innerWidth;
      st.width = track.scrollWidth;
      st.max = Math.max(0, st.width - st.vw);
      st.parallax = Array.from(track.querySelectorAll<HTMLElement>("[data-parallax]")).map(
        (el) => ({
          el,
          off: offsetWithin(el, track),
          k: Number(el.dataset["parallax"] ?? 0),
        }),
      );
      st.skews = Array.from(track.querySelectorAll<HTMLElement>("[data-skew]"));
      st.chapters = Array.from(track.querySelectorAll<HTMLElement>("[data-chapter]")).map((el) => ({
        id: el.dataset["chapter"] ?? "",
        off: offsetWithin(el, track),
      }));
      st.fill = root.querySelector<HTMLElement>("[data-progress-fill]");
      st.dirty = true;
    };

    const render = () => {
      const { current, vw, max } = st;
      track.style.transform = `translate3d(${-current.toFixed(2)}px,0,0)`;
      if (backdropRef.current) {
        backdropRef.current.style.transform = `translate3d(${(-current * 0.3).toFixed(2)}px,0,0)`;
      }
      for (const p of st.parallax) {
        const rel = current - p.off;
        if (rel < -vw * 1.5 || rel > vw * 1.5) continue;
        const x = clamp(rel * p.k, -vw * 0.35, vw * 0.35);
        p.el.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      }
      const progress = max > 0 ? current / max : 0;
      progressRef.current = progress;
      scrollRef.current = current;
      if (st.fill) st.fill.style.transform = `scaleX(${progress.toFixed(4)})`;

      // Direct GPU-composited smoothstep opacity updates for background layers (zero React re-renders).
      const l2 = smoothstep(0.25, 0.32, progress);
      const l3 = smoothstep(0.53, 0.6, progress);
      if (layer2Ref.current) layer2Ref.current.style.opacity = l2.toFixed(3);
      if (layer3Ref.current) layer3Ref.current.style.opacity = l3.toFixed(3);

      const nextDark = progress > 0.285;
      if (nextDark !== st.isDark) {
        st.isDark = nextDark;
        setIsDarkTheme(nextDark);
      }

      let active = "khai-mac";
      for (const c of st.chapters) if (c.off <= current + vw * 0.5) active = c.id;
      if (active !== st.active) {
        st.active = active;
        setActiveChapter(active);
      }
    };

    let raf = 0;
    const frame = () => {
      st.target = clamp(st.target, 0, st.max);
      const prev = st.current;
      st.current += (st.target - st.current) * (reduced ? 1 : 0.085);
      if (Math.abs(st.target - st.current) < 0.05) st.current = st.target;
      const v = st.current - prev;
      velocityRef.current = v;
      if (v !== 0 || st.dirty) {
        st.dirty = false;
        render();
      }
      // Velocity skew: cards lean with the scroll and spring back upright.
      const wanted = reduced ? 0 : clamp(-v * 0.11, -4, 4);
      let skew = st.skew + (wanted - st.skew) * 0.16;
      if (Math.abs(skew) < 0.01) skew = 0;
      if (skew !== st.skew) {
        st.skew = skew;
        const value = skew === 0 ? "" : `skewX(${skew.toFixed(2)}deg)`;
        for (const el of st.skews) el.style.transform = value;
      }
      raf = requestAnimationFrame(frame);
    };

    const onWheel = (e: WheelEvent) => {
      if (st.locked) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? st.vw : 1;
      st.target += (e.deltaY + e.deltaX) * unit * 1.15;
    };

    const editable = (t: EventTarget | null) =>
      t instanceof HTMLElement &&
      (t.isContentEditable || t.matches("input, textarea, select, [contenteditable='true']"));

    const onKey = (e: KeyboardEvent) => {
      if (st.locked || editable(e.target)) return;
      if (e.key === "ArrowRight") st.target += st.vw * 0.6;
      else if (e.key === "ArrowLeft") st.target -= st.vw * 0.6;
    };

    let drag: { x: number; y: number; moved: number; last: number; touch: boolean } | null = null;
    const onDown = (e: PointerEvent) => {
      if (st.locked || editable(e.target) || (e.pointerType === "mouse" && e.button !== 0)) return;
      drag = { x: e.clientX, y: e.clientY, moved: 0, last: 0, touch: e.pointerType !== "mouse" };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      drag.x = e.clientX;
      drag.y = e.clientY;
      // On touch, a vertical swipe also moves the scroll so either gesture works.
      const d = drag.touch && Math.abs(dy) > Math.abs(dx) ? dy : dx;
      drag.moved += Math.abs(d);
      drag.last = d;
      st.target -= d * (drag.touch ? 1.8 : 1.5);
      if (drag.moved > 6) root.classList.add("is-dragging");
    };
    const onUp = () => {
      if (!drag) return;
      st.target -= drag.last * (drag.touch ? 14 : 8);
      if (drag.moved > 6) {
        st.suppressClick = true;
        window.setTimeout(() => (st.suppressClick = false), 60);
      }
      drag = null;
      root.classList.remove("is-dragging");
    };
    const onClickCapture = (e: MouseEvent) => {
      if (!st.suppressClick) return;
      st.suppressClick = false;
      e.preventDefault();
      e.stopPropagation();
    };

    // Keyboard focus on an off-screen control: bring it into view through the engine.
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (drag || !track.contains(el) || !el.matches(":focus-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.left >= 0 && rect.right <= st.vw) return;
      st.target = clamp(offsetWithin(el, track) - st.vw * 0.3, 0, st.max);
    };
    const onNativeScroll = () => {
      root.scrollLeft = 0;
      root.scrollTop = 0;
    };

    measure();
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    root.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    root.addEventListener("click", onClickCapture, true);
    root.addEventListener("focusin", onFocus);
    root.addEventListener("scroll", onNativeScroll);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      root.removeEventListener("click", onClickCapture, true);
      root.removeEventListener("focusin", onFocus);
      root.removeEventListener("scroll", onNativeScroll);
    };
  }, []);

  const value = useMemo(
    () => ({ progressRef, velocityRef, scrollRef, trackRef, jumpTo, setLocked, activeChapter }),
    [jumpTo, setLocked, activeChapter],
  );

  return (
    <JourneyContext.Provider value={value}>
      <div
        ref={rootRef}
        data-cursor={ui.cursor.drag}
        style={{ "--t1": isDarkTheme ? 1 : 0 } as CSSProperties}
        className="heritage-surface fixed inset-0 touch-none overflow-hidden transition-colors duration-700 select-none"
      >
        {/* 3 GPU-composited fixed background layers */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            backgroundColor: "#F5EBDD",
            opacity: 1,
            willChange: "opacity",
            transform: "translateZ(0)",
          }}
        >
          <div className="paper-grain absolute inset-0" />
        </div>
        <div
          ref={layer2Ref}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            backgroundColor: "#292522",
            opacity: 0,
            willChange: "opacity",
            transform: "translateZ(0)",
          }}
        />
        <div
          ref={layer3Ref}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background: "linear-gradient(135deg, #4A1614 0%, #7D231F 55%, #9F302B 100%)",
            opacity: 0,
            willChange: "opacity",
            transform: "translateZ(0)",
          }}
        />
        <div
          ref={backdropRef}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-[1] will-change-transform"
        >
          {backdrop}
        </div>
        <div
          ref={trackRef}
          data-testid="journey-track"
          className="relative z-10 flex h-full w-max items-stretch pt-16 pb-24 will-change-transform"
        >
          {children}
        </div>
        {chrome}
      </div>
    </JourneyContext.Provider>
  );
}
