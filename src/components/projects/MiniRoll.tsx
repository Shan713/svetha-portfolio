"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { FrameLink } from "./FrameLink";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/** A film canister in the bottom-left corner. Click it and the other rolls unspool upward. */
export function MiniRoll({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const others = projects.filter((p) => p.slug !== current);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={root} className="fixed bottom-4 left-4 z-40 flex flex-col-reverse items-start sm:bottom-6 sm:left-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mini-roll"
        className="group flex items-center gap-3 rounded-full border border-snow/15 bg-carbon/85 py-1.5 pl-1.5 pr-4 backdrop-blur transition-colors hover:border-snow/50"
      >
        <Canister spinning={open && !reduced} />
        <span className="osd text-[10px] text-snow/80">{open ? "Close roll" : "Other rolls"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mini-roll"
            aria-label="Other projects"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: reduced ? 0.01 : 0.55, ease: [0.7, 0, 0.2, 1] }}
            className="relative mb-2 ml-3 max-h-[calc(100svh-140px)] overflow-y-auto film-base px-[9px] [scrollbar-width:none]"
            data-lenis-prevent
          >
            <div className="sprockets-v" aria-hidden />
            <ul className="flex flex-col gap-2 py-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <FrameLink
                    href={`/projects/${p.slug}`}
                    src={p.frames.b.src}
                    label={`ROLL ${p.roll} · ${p.title.toUpperCase()}`}
                    className="group/f relative block aspect-[4/3] w-[120px] overflow-hidden rounded-[2px] sm:w-[136px]"
                    ariaLabel={`Roll ${p.roll}: ${p.title}`}
                  >
                    <Image src={p.frames.b.src} alt="" fill sizes="136px" quality={70} className="object-cover transition-transform group-hover/f:scale-105" />
                    <span className="osd absolute inset-x-0 bottom-0 bg-black/70 px-1.5 py-1 text-[8px] leading-tight text-snow">
                      {p.roll} · {p.title}
                    </span>
                  </FrameLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

function Canister({ spinning }: { spinning: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className="size-9" aria-hidden>
      <rect x="6" y="8" width="24" height="26" rx="3" fill="#6b1a2a" />
      <rect x="6" y="8" width="24" height="26" rx="3" fill="url(#cg)" />
      <rect x="10" y="4" width="16" height="5" rx="1.5" fill="#2a2522" />
      <rect x="10" y="33" width="16" height="4" rx="1.5" fill="#2a2522" />
      <rect x="9" y="15" width="18" height="9" fill="#ece6da" />
      <text x="18" y="22" textAnchor="middle" fontSize="6" fontFamily="monospace" fill="#0b0a09">SVAN</text>
      {/* film leader */}
      <path d="M30 18 h7 v8 h-7" fill="#e9a23b" opacity="0.85" />
      <g style={{ transformOrigin: "18px 6px", animation: spinning ? "spin 1.2s linear infinite" : undefined }}>
        <circle cx="18" cy="6" r="1.4" fill="#ece6da" />
      </g>
      <defs>
        <linearGradient id="cg" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".15" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
      </defs>
    </svg>
  );
}
