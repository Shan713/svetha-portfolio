"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Board } from "@/content/projects";
import { Develop } from "@/components/Develop";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

/**
 * Presentation boards and final photographs as a contact sheet. Each opens in a loupe
 * (a full-screen viewer that can be panned on small screens).
 */
export function BoardGallery({ boards, startFrame = 1, layout }: { boards: Board[]; startFrame?: number; layout: "boards" | "finals" }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className={layout === "boards" ? "space-y-10 md:space-y-16" : "grid gap-6 md:grid-cols-2 md:gap-10"}>
        {boards.map((b, i) => {
          const portrait = b.h > b.w;
          const wide = layout === "finals" && !portrait;
          return (
            <Develop as="li" key={b.src} className={wide ? "md:col-span-2" : portrait && layout === "finals" ? "md:max-w-[80%] md:justify-self-center" : ""}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full text-left"
                aria-label={`Open ${b.caption} full screen`}
              >
                <span className="block overflow-hidden bg-white p-[clamp(6px,1vw,14px)] shadow-[0_30px_50px_-30px_rgb(40_30_20/0.5),0_0_0_1px_rgb(0_0_0/0.06)]">
                  <Image
                    src={b.src}
                    alt={b.alt}
                    width={b.w}
                    height={b.h}
                    sizes={wide || layout === "boards" ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                    quality={80}
                    className="h-auto w-full transition-transform duration-700 ease-[var(--ease-develop)] group-hover:scale-[1.01]"
                  />
                </span>
                <span className="osd mt-3 flex items-baseline gap-3 text-[11px] text-pearl/60">
                  <span className="text-maroon-hi">FR {String(startFrame + i).padStart(2, "0")}</span>
                  <span className="text-pearl/85 normal-case tracking-normal font-sans text-[14px]">{b.caption}</span>
                  <span className="ml-auto opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">⊕ Loupe</span>
                </span>
              </button>
            </Develop>
          );
        })}
      </ul>
      <Loupe boards={boards} index={open} onIndex={setOpen} />
    </>
  );
}

function Loupe({ boards, index, onIndex }: { boards: Board[]; index: number | null; onIndex: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { stop, start } = useSmoothScroll();
  const b = index === null ? null : boards[index];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) {
      d.showModal();
      stop();
    }
    if (index === null && d.open) {
      d.close();
      start();
    }
  }, [index, stop, start]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onIndex((index + 1) % boards.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + boards.length) % boards.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, boards.length, onIndex]);

  return (
    <dialog
      ref={ref}
      aria-label={b ? b.caption : "Loupe"}
      onCancel={(e) => {
        e.preventDefault();
        onIndex(null);
      }}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none bg-black/95 p-0 text-snow backdrop:bg-black"
      data-lenis-prevent
    >
      {b && (
        <div className="flex h-full flex-col">
          <div className="osd flex items-center justify-between gap-4 border-b border-snow/10 px-[var(--gutter)] py-3 text-[11px]">
            <span className="truncate text-snow/70">
              <span className="text-maroon-hi">{String((index ?? 0) + 1).padStart(2, "0")}/{String(boards.length).padStart(2, "0")}</span> · {b.caption}
            </span>
            <span className="flex shrink-0 gap-2">
              <button type="button" className="border border-snow/30 px-3 py-2 hover:bg-snow hover:text-carbon" onClick={() => onIndex(((index ?? 0) - 1 + boards.length) % boards.length)} aria-label="Previous image">◂</button>
              <button type="button" className="border border-snow/30 px-3 py-2 hover:bg-snow hover:text-carbon" onClick={() => onIndex(((index ?? 0) + 1) % boards.length)} aria-label="Next image">▸</button>
              <button type="button" autoFocus className="border border-snow/30 px-3 py-2 hover:bg-snow hover:text-carbon" onClick={() => onIndex(null)}>✕ Close</button>
            </span>
          </div>
          {/* On narrow screens wide boards keep their height and pan horizontally. */}
          <div className="flex flex-1 items-center overflow-auto p-4">
            <Image
              key={b.src}
              src={b.src}
              alt={b.alt}
              width={b.w}
              height={b.h}
              sizes="100vw"
              quality={80}
              className={`m-auto h-auto max-h-full w-auto max-w-none object-contain ${b.w > b.h ? "min-w-[180vw] md:min-w-0 md:max-w-full" : "max-w-full"}`}
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
