"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { profileSlides } from "@/content/site";
import { useCanHover, usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const INTERVAL = 2400;

/**
 * A vintage compact digital camera, built from HTML/CSS (no bitmap).
 * - Desktop: hovering the LCD plays the slideshow.
 * - Touch: the slideshow autoplays and the LCD can be swiped.
 * - The four D-pad buttons step through photographs; FUNC opens the profile.
 */
export function Digicam({ onOpenProfile }: { onOpenProfile: () => void }) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [showInfo, setShowInfo] = useState(true);
  const [flash, setFlash] = useState(0);
  const canHover = useCanHover();
  const reduced = usePrefersReducedMotion();
  const n = profileSlides.length;
  const slide = profileSlides[index];

  const step = useCallback((d: number) => setIndex((i) => (i + d + n) % n), [n]);

  // Hover-to-play on desktop; autoplay on touch (unless reduced motion or paused).
  const playing = canHover ? hovering : autoplay && !reduced;
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => step(1), INTERVAL);
    return () => clearInterval(id);
  }, [playing, step]);

  // Swipe on the LCD.
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - s.y)) {
      swiped.current = true;
      step(dx < 0 ? 1 : -1);
    }
  };

  // Clicking anywhere on the camera body opens the profile; its own buttons keep their jobs.
  // (Keyboard users reach the same thing through the MENU and FUNC buttons.)
  const onBodyClick = (e: React.MouseEvent) => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    if ((e.target as Element).closest("button")) return;
    onOpenProfile();
  };

  const shoot = () => {
    setFlash((f) => f + 1);
  };

  const fileNo = String(index + 1).padStart(4, "0");

  return (
    <div className="relative mx-auto w-full max-w-[720px] select-none">
      {/* Top plate: shutter + mode dial + power, sitting above the body */}
      <div className="relative z-0 mx-[7%] flex h-6 items-end justify-end gap-[5%] sm:h-7">
        {/* Power button */}
        <span aria-hidden className="mb-px h-1.5 w-7 rounded-t-sm bg-gradient-to-b from-[#f4f4f2] via-[#b9b7b2] to-[#7c7a76] shadow-[0_-1px_0_rgb(255_255_255/0.9)_inset]" />
        {/* Knurled mode dial, seen edge-on */}
        <span
          aria-hidden
          className="h-3 w-20 rounded-t-[4px] shadow-[inset_0_1px_0_rgb(255_255_255/0.8),0_-1px_2px_rgb(0_0_0/0.25)] sm:h-3.5 sm:w-24"
          style={{
            background:
              "linear-gradient(180deg, rgb(255 255 255/0.55), transparent 45%, rgb(0 0 0/0.35)), repeating-linear-gradient(90deg, #d9d7d2 0 2px, #8e8b86 2px 3px, #f3f2ef 3px 4px)",
          }}
        />
        <button
          type="button"
          onClick={shoot}
          aria-label="Shutter release — take a picture"
          className="group relative h-4 w-12 rounded-t-full shadow-[inset_0_1px_0_#fff,0_-1px_3px_rgb(0_0_0/0.25)] transition-transform active:translate-y-0.5 sm:h-5 sm:w-14"
          style={{ background: "linear-gradient(180deg, #ffffff 0%, #d6d4cf 30%, #8f8c86 70%, #c9c6c0 100%)" }}
        >
          <span className="absolute inset-x-2.5 top-1 h-1 rounded-full bg-white/80 blur-[1px]" />
        </button>
      </div>

      {/* Polished chrome trim around the body */}
      <div
        onClick={onBodyClick}
        className="relative z-10 cursor-pointer rounded-[29px] p-[3px] shadow-[0_50px_70px_-35px_rgb(40_10_15/0.55),0_18px_30px_-18px_rgb(0_0_0/0.45),0_2px_4px_rgb(0_0_0/0.18)]"
        style={{ background: "linear-gradient(160deg, #ffffff 0%, #b9b6b0 22%, #f4f3f0 45%, #8a8781 70%, #dedcd7 100%)" }}
      >
      {/* Body: glossy lacquered shell */}
      <div
        className="relative rounded-[26px] p-[3.2%] shadow-[inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-3px_8px_rgb(0_0_0/0.4),inset_3px_0_6px_rgb(255_255_255/0.08)]"
        style={{
          background: [
            "linear-gradient(180deg, rgb(255 255 255/0.34) 0%, rgb(255 255 255/0.08) 5%, transparent 13%, transparent 84%, rgb(0 0 0/0.3) 100%)",
            "linear-gradient(110deg, transparent 0 18%, rgb(255 255 255/0.2) 23%, rgb(255 255 255/0.05) 30%, transparent 34%)",
            "radial-gradient(130% 100% at 25% 0%, #a8304a 0%, #7c1e32 38%, #521022 78%, #3b0a17 100%)",
          ].join(", "),
        }}
      >
        {/* Specular highlight running along the top edge */}
        <span aria-hidden className="pointer-events-none absolute inset-x-[8%] top-[3px] h-[3px] rounded-full bg-white/70 blur-[1.5px]" />
        {/* Textured thumb grip */}
        <span
          aria-hidden
          className="pointer-events-none absolute right-[2.2%] top-[10%] hidden h-[34%] w-[2.4%] rounded-full sm:block"
          style={{ background: "repeating-linear-gradient(180deg, rgb(0 0 0/0.35) 0 2px, rgb(255 255 255/0.12) 2px 3px, transparent 3px 6px)" }}
        />

        <div className="relative flex flex-col gap-[4%] sm:flex-row sm:items-stretch">
          {/* LCD bezel */}
          <div className="relative rounded-[14px] bg-[linear-gradient(160deg,#2a2a2c,#0b0b0c_40%,#151517)] p-[2.2%] shadow-[inset_0_2px_6px_rgb(0_0_0/0.9),0_1px_0_rgb(255_255_255/0.35),0_-1px_0_rgb(0_0_0/0.4)] sm:w-[62%]">
            <div
              role="region"
              aria-roledescription="slideshow"
              aria-label="Photographs of Svetha and her work"
              className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-black sm:aspect-[4/3]"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              style={{ touchAction: "pan-y" }}
            >
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={slide.src}
                  className="absolute inset-0"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, filter: "brightness(2.2)" }}
                  animate={{ opacity: 1, filter: "brightness(1)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0.01 : 0.28, ease: "easeOut" }}
                >
                  {/* Pillarbox blur, as a camera would show a portrait frame */}
                  <Image src={slide.src} alt="" fill sizes="10vw" className="scale-110 object-cover opacity-40 blur-xl" aria-hidden />
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 640px) 420px, 80vw"
                    quality={80}
                    priority={index === 0}
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {/* LCD scanlines + glass */}
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.18)_0_1px,transparent_1px_3px)] mix-blend-multiply" />
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgb(255_255_255/0.2)_0%,rgb(255_255_255/0.06)_38%,transparent_38.5%)]" />

              {/* On-screen info */}
              {showInfo && (
                <div aria-hidden className="pointer-events-none absolute inset-0 p-2 font-lcd text-[clamp(13px,2.6vw,19px)] leading-none text-white [text-shadow:0_1px_2px_#000] sm:p-3">
                  <div className="flex justify-between">
                    <span>▶ 100-{fileNo}</span>
                    <span>{index + 1}/{n}</span>
                  </div>
                  <div className="absolute inset-x-2 bottom-2 sm:inset-x-3 sm:bottom-3">
                    <div className="truncate">{slide.caption}</div>
                    <div className="mt-1 flex justify-between text-white/80">
                      <span>F2.8 1/125 ISO400</span>
                      <span>{playing ? "■ PLAY" : canHover ? "HOVER ▶" : "II PAUSE"}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Shutter flash */}
              <AnimatePresence>
                {flash > 0 && (
                  <motion.span
                    key={flash}
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-white"
                    initial={{ opacity: reduced ? 0 : 0.95 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </AnimatePresence>
            </div>
            <p className="sr-only" aria-live="polite">
              Photograph {index + 1} of {n}: {slide.alt}
            </p>
          </div>

          {/* Controls */}
          <div className="relative flex flex-1 flex-row items-center justify-between gap-4 sm:flex-col sm:justify-between sm:py-1">
            {/* Speaker grille + LEDs */}
            <div aria-hidden className="hidden items-center justify-between sm:flex sm:w-full">
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="size-1.5 rounded-full bg-black/50 shadow-[inset_0_1px_1px_rgb(0_0_0/0.8)]" />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${playing ? "bg-[#7cd17c] shadow-[0_0_6px_#7cd17c]" : "bg-black/50"}`} />
                <span className="size-1.5 rounded-full bg-[#e9a23b] shadow-[0_0_6px_#e9a23b]" />
              </div>
            </div>

            <DPad onPrev={() => step(-1)} onNext={() => step(1)} onFunc={onOpenProfile} />

            <div className="flex flex-col gap-2 sm:w-full sm:flex-row sm:justify-between">
              <PillButton onClick={() => setShowInfo((v) => !v)} pressed={showInfo} label="DISP." aria="Toggle on-screen information" />
              <PillButton
                onClick={() => (canHover ? step(1) : setAutoplay((v) => !v))}
                pressed={canHover ? undefined : autoplay}
                label={canHover ? "▶ NEXT" : autoplay ? "II PAUSE" : "▶ PLAY"}
                aria={canHover ? "Next photograph" : autoplay ? "Pause slideshow" : "Play slideshow"}
              />
              <PillButton onClick={onOpenProfile} label="MENU" aria="Open profile" />
            </div>
          </div>
        </div>

        {/* Engraving */}
        <div aria-hidden className="mt-[2.5%] flex items-center justify-between px-1">
          <span className="font-display text-sm tracking-[0.3em] text-black/45 [text-shadow:0_1px_0_rgb(255_255_255/0.12)] sm:text-base">SVAN</span>
          <span className="font-mono text-[9px] tracking-[0.2em] text-black/45 [text-shadow:0_1px_0_rgb(255_255_255/0.1)]">DIGITAL · 7.1 MP · 3× OPTICAL</span>
        </div>
      </div>
      </div>
    </div>
  );
}

function DPad({ onPrev, onNext, onFunc }: { onPrev: () => void; onNext: () => void; onFunc: () => void }) {
  const arrow =
    "absolute grid place-items-center text-[10px] text-[#3a3530] transition-colors hover:text-maroon focus-visible:outline-offset-1 active:text-maroon";
  return (
    <div className="relative size-[clamp(112px,22vw,150px)] shrink-0 rounded-full bg-[radial-gradient(circle_at_50%_30%,#3a0a15,#1e050b)] p-[7%] shadow-[inset_0_2px_5px_rgb(0_0_0/0.7),0_1px_0_rgb(255_255_255/0.3)]">
      {/* Brushed-metal ring */}
      <div
        className="relative size-full rounded-full shadow-[0_2px_4px_rgb(0_0_0/0.6),inset_0_1px_0_#fff]"
        style={{ background: "conic-gradient(from 20deg, #f1efeb, #9d978f, #e8e5df, #7f7a73, #f1efeb, #a39d95, #ecebe6, #8a847c, #f1efeb)" }}
      >
        <button type="button" onClick={onPrev} aria-label="Previous photograph" className={`${arrow} left-1/2 top-0 h-[30%] w-[34%] -translate-x-1/2`}>▲</button>
        <button type="button" onClick={onNext} aria-label="Next photograph" className={`${arrow} bottom-0 left-1/2 h-[30%] w-[34%] -translate-x-1/2`}>▼</button>
        <button type="button" onClick={onPrev} aria-label="Previous photograph" className={`${arrow} left-0 top-1/2 h-[34%] w-[30%] -translate-y-1/2`}>◀</button>
        <button type="button" onClick={onNext} aria-label="Next photograph" className={`${arrow} right-0 top-1/2 h-[34%] w-[30%] -translate-y-1/2`}>▶</button>
        <button
          type="button"
          onClick={onFunc}
          aria-label="FUNC — open Svetha's profile"
          className="absolute left-1/2 top-1/2 grid size-[42%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-b from-[#8a2335] to-[#4a0f1b] font-mono text-[10px] font-medium tracking-wider text-pearl shadow-[0_2px_4px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.25)] transition-transform hover:brightness-125 active:scale-95"
        >
          FUNC
          <span className="absolute -bottom-0.5 left-1/2 h-px w-3 -translate-x-1/2 bg-pearl/40" aria-hidden />
        </button>
      </div>
    </div>
  );
}

function PillButton({ label, aria, onClick, pressed }: { label: string; aria: string; onClick: () => void; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={aria}
      aria-pressed={pressed}
      className="min-h-9 min-w-16 rounded-full bg-[linear-gradient(180deg,#ffffff_0%,#dcdad5_35%,#9c9993_80%,#c8c5bf_100%)] px-3 font-mono text-[10px] font-medium tracking-wider text-[#2a2522] shadow-[0_2px_3px_rgb(0_0_0/0.6),inset_0_1px_0_#fff] transition-transform hover:brightness-110 active:translate-y-px"
    >
      {label}
    </button>
  );
}
