"use client";

import { useEffect, useId, useRef, useState } from "react";
import { svanStory } from "@/content/site";
import { Logo } from "./Logo";

/**
 * The SVAN logo as a button. Hovering it (with a mouse) or clicking/tapping it opens a small card
 * beside it explaining the name. A click pins the card open until the visitor clicks elsewhere,
 * clicks the logo again or presses Esc.
 */
export function LogoStory({
  logoClassName,
  placement,
  heading = false,
}: {
  logoClassName: string;
  /** "below": under the logo, aligned to its left edge (nav bar). "hero": beside it on wide screens, over it otherwise. */
  placement: "below" | "hero";
  /** Render the logo inside the page's <h1>. */
  heading?: boolean;
}) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hover || pinned;
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const leave = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        setPinned(false);
        setHover(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault(); // keep the project page's Esc-to-close from also firing
      setPinned(false);
      setHover(false);
      btn.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(leave.current), []);

  const trigger = (
    <button
      ref={btn}
      type="button"
      aria-expanded={open}
      aria-controls={id}
      onClick={() => {
        // First click pins the card open (even if hover already showed it); the next one closes it.
        if (pinned) setHover(false);
        setPinned(!pinned);
      }}
      className="cursor-pointer align-middle text-pearl"
    >
      <Logo className={logoClassName} />
      <span className="sr-only"> — what the name means</span>
    </button>
  );

  const pos =
    placement === "below"
      ? "left-0 top-full mt-3 origin-top-left"
      : // Beside the logo on wide screens; on smaller ones there is no room around it, so the card
        // floats over the logo itself (a tap anywhere else closes it).
        "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-full xl:ml-6 xl:w-[300px] xl:translate-x-0";

  return (
    <div
      ref={root}
      className="relative inline-block"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(leave.current);
        setHover(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        leave.current = setTimeout(() => setHover(false), 220);
      }}
    >
      {heading ? <h1 className="vf-logo">{trigger}</h1> : trigger}

      <div
        id={id}
        role="note"
        aria-label="About the name SVAN"
        className={`absolute z-50 w-[min(340px,86vw)] text-left transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-develop)] ${pos} ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        <div className="relative border border-pearl/20 bg-ink/95 p-5 text-pearl shadow-[0_24px_50px_-20px_rgb(30_20_10/0.45)] backdrop-blur-md">
          <p className="osd mb-3 flex items-center gap-2 text-[10px] text-pearl-dim">
            <span aria-hidden className="size-1.5 rounded-full bg-rec" />
            SVAN · The name
          </p>
          <div className="space-y-2.5 font-sans text-[13.5px] leading-relaxed normal-case tracking-normal">
            {svanStory.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
