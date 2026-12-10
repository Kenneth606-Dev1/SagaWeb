import { useEffect, useRef, useState } from "react";

/** Thin gold ring that trails the mouse and shows the label of the nearest [data-cursor]. */
export function HeritageCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    setEnabled(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;
    let x = -100;
    let y = -100;
    let tx = x;
    let ty = y;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const host = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(host?.getAttribute("data-cursor") ?? "");
    };
    const frame = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      ring.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(frame);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  const big = label !== "";
  return (
    <div
      ref={ringRef}
      aria-hidden
      className={`pointer-events-none fixed top-0 left-0 z-[200] flex items-center justify-center rounded-full border border-gold/85 text-[9px] font-medium tracking-[0.1em] whitespace-nowrap text-gold transition-[width,height,background-color] duration-300 ${
        big ? "h-[50px] w-[50px] bg-charcoal/65" : "h-5 w-5"
      }`}
    >
      {label}
    </div>
  );
}
