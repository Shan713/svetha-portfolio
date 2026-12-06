"use client";

import { useEffect } from "react";
import { useFilmTransition } from "@/components/providers/FilmTransition";

/**
 * A close button that stays in the corner while a project is open. It (or Esc) rewinds back
 * to the frames on the home page. Esc is left alone while a dialog (the loupe) is open.
 */
export function CloseProject() {
  const { rewind } = useFilmTransition();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || document.querySelector("dialog[open]")) return;
      rewind("/#projects");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rewind]);

  return (
    <button
      type="button"
      onClick={() => rewind("/#projects")}
      aria-label="Close project and return to the frames"
      className="osd fixed right-[var(--gutter)] top-[72px] z-40 flex items-center gap-2 rounded-full border border-snow/30 bg-carbon/70 py-2 pr-4 pl-3 text-[11px] text-snow shadow-[0_6px_20px_-8px_rgb(0_0_0/0.6)] backdrop-blur-md transition-colors hover:bg-carbon"
    >
      <span aria-hidden className="grid size-5 place-items-center text-base leading-none">✕</span>
      Close
      <kbd className="ml-1 hidden font-mono text-[9px] text-snow/50 sm:inline">ESC</kbd>
    </button>
  );
}
