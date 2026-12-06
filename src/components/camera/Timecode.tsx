"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const pad = (n: number) => String(n).padStart(2, "0");

/** A running SMPTE-style timecode (HH:MM:SS:FF at 24fps). Writes straight to the DOM to avoid re-rendering. */
export function Timecode({ start = 5 * 60, fps = 24 }: { start?: number; fps?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const t0 = performance.now();
    let raf = 0;
    let last = "";
    const render = (now: number) => {
      const total = start + (now - t0) / 1000;
      const f = Math.floor((total % 1) * fps);
      const s = Math.floor(total);
      const text = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`;
      if (text !== last) {
        el.textContent = text;
        last = text;
      }
      raf = requestAnimationFrame(render);
    };
    if (reduced) {
      // Tick once a second instead of every frame.
      const id = setInterval(() => render(performance.now()), 1000);
      render(performance.now());
      cancelAnimationFrame(raf);
      return () => clearInterval(id);
    }
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [start, fps, reduced]);

  return (
    <span ref={ref} aria-hidden className="tabular-nums">
      00:05:00:00
    </span>
  );
}
