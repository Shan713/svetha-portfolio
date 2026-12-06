"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { useFilmTransition } from "@/components/providers/FilmTransition";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const HOLD_MS = 2200;

/**
 * The last frame of a roll. When it is fully in view the film starts rewinding back to the
 * contact sheet; the visitor can stop it, rewind straight away, or load the next roll.
 * With reduced motion it never auto-advances.
 */
export function EndOfRoll({ next }: { next: Project }) {
  const ref = useRef<HTMLElement>(null);
  const { rewind } = useFilmTransition();
  const reduced = usePrefersReducedMotion();
  const [state, setState] = useState<"idle" | "counting" | "stopped">("idle");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced || state === "stopped") return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setState(e.intersectionRatio > 0.85 ? "counting" : "idle"), { threshold: [0, 0.85, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, state]);

  useEffect(() => {
    if (state !== "counting") return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / HOLD_MS);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else rewind("/#projects");
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state, rewind]);

  return (
    <section ref={ref} aria-label="End of roll" className="relative flex min-h-[80svh] flex-col items-center justify-center gap-8 px-[var(--gutter)] py-24 text-center">
      <p className="kicker">End of roll</p>
      <p className="font-display text-[clamp(2.4rem,7vw,6rem)] leading-none">Rewind to the contact sheet</p>

      {/* Rewind meter */}
      <div className="w-full max-w-md" aria-hidden={state !== "counting"}>
        <div className="h-px w-full bg-pearl/15">
          <div className="h-px bg-rec transition-[width] duration-75" style={{ width: `${(state === "counting" ? progress : 0) * 100}%` }} />
        </div>
        <p className="osd mt-3 h-4 text-[10px] text-pearl/60" aria-live="polite">
          {state === "counting" ? "◂◂ Rewinding…" : state === "stopped" ? "Rewind stopped" : reduced ? "" : "Hold here to rewind"}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => rewind("/#projects")} className="osd border border-pearl/40 px-4 py-3 transition-colors hover:bg-pearl hover:text-ink">
          ◂◂ Rewind now
        </button>
        {state === "counting" && (
          <button type="button" onClick={() => setState("stopped")} className="osd border border-pearl/20 px-4 py-3 text-pearl/70 transition-colors hover:border-pearl hover:text-pearl">
            ■ Stay here
          </button>
        )}
        <Link href={`/projects/${next.slug}`} className="osd border border-maroon-hi/60 bg-maroon/40 px-4 py-3 transition-colors hover:bg-maroon">
          Next roll · {next.title} ▸
        </Link>
      </div>
    </section>
  );
}
