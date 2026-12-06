"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/content/site";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { Brackets } from "@/components/camera/Brackets";
import { Timecode } from "@/components/camera/Timecode";

type Line = { x1: number; y1: number; x2: number; y2: number };

const PANELS = [
  { id: "about", tag: "ABOUT_ME", side: "left" },
  { id: "education", tag: "EDUCATION", side: "left" },
  { id: "experience", tag: "EXPERIENCE", side: "right" },
  { id: "skills", tag: "SKILLS", side: "right" },
  { id: "software", tag: "SOFTWARE_&_DIGITAL", side: "right" },
] as const;
type PanelId = (typeof PANELS)[number]["id"];

/**
 * Profile dialog styled as a camera's face-detection screen. The photograph sits in the middle;
 * thin dark-blue lines run from the detected face to the data panels on either side.
 */
export function ProfileDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const panels = useRef<Record<string, HTMLElement | null>>({});
  const [lines, setLines] = useState<Line[]>([]);
  const { stop, start } = useSmoothScroll();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      stop();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open, stop]);

  // Connector lines: from the nearest corner of the face box to the nearest corner of each panel.
  const measure = useCallback(() => {
    const s = stage.current?.getBoundingClientRect();
    const f = face.current?.getBoundingClientRect();
    if (!s || !f || window.innerWidth < 768) return setLines([]);
    const out: Line[] = [];
    const faceMid = f.top + f.height / 2;
    for (const p of PANELS) {
      const el = panels.current[p.id];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const left = p.side === "left";
      // Join the face box's nearest corner to the panel edge, at a height clamped inside the panel.
      const above = r.top + r.height / 2 < faceMid;
      const y2 = Math.min(Math.max(faceMid, r.top + 14), r.bottom - 14);
      out.push({
        x1: (left ? f.left : f.right) - s.left,
        y1: (above ? f.top : f.bottom) - s.top,
        x2: (left ? r.right : r.left) - s.left,
        y2: y2 - s.top,
      });
    }
    setLines(out);
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 700); // after entrance animation settles
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [open, measure]);

  const close = () => {
    start();
    onClose();
  };

  const ease = [0.22, 1, 0.36, 1] as const;
  const d = (delay: number) => ({ duration: reduced ? 0.01 : 0.6, delay: reduced ? 0 : delay, ease });

  return (
    <dialog
      ref={ref}
      aria-labelledby="profile-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto bg-ink/95 p-0 text-pearl backdrop:bg-black/40"
      data-lenis-prevent
    >
      {open && (
        <div className="relative min-h-full px-[var(--gutter)] py-5">
          {/* Screen furniture */}
          <div className="osd flex items-center justify-between text-pearl">
            <span className="bg-pearl px-1.5 text-ink">CAM02</span>
            <span className="hidden text-pearl/70 sm:inline">FACE DETECTION · 1 SUBJECT</span>
            <span className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-rec">
                <span aria-hidden className="size-2.5 animate-blink rounded-full bg-rec" /> REC
              </span>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="border border-pearl/40 px-3 py-2 text-pearl transition-colors hover:border-pearl hover:bg-pearl hover:text-ink"
              >
                ✕ Close <span className="text-pearl/50 max-sm:hidden">[Esc]</span>
              </button>
            </span>
          </div>

          <div ref={stage} className="relative mx-auto mt-4 max-w-6xl">
            <Brackets className="hidden text-cobalt/70 md:block" size="36px" thickness={1.5} />

            {/* Connector lines (desktop) */}
            <svg aria-hidden className="pointer-events-none absolute inset-0 hidden size-full overflow-visible md:block">
              {lines.map((l, i) => (
                <motion.line
                  key={i}
                  x1={l.x1}
                  y1={l.y1}
                  x2={l.x2}
                  y2={l.y2}
                  stroke="var(--color-cobalt)"
                  strokeWidth={1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={d(0.15 * i)}
                />
              ))}
            </svg>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_minmax(240px,30%)_1fr] md:gap-x-14 md:py-10">
              {/* Photograph */}
              <motion.figure
                initial={{ opacity: 0, scale: 1.04, filter: "brightness(2)" }}
                animate={{ opacity: 1, scale: 1, filter: "brightness(1)" }}
                transition={d(0)}
                className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden md:col-start-2 md:row-start-1 md:max-w-none md:self-center"
              >
                <Image
                  src={profile.photo.src}
                  alt="Svetha"
                  fill
                  sizes="(min-width: 768px) 34vw, 340px"
                  quality={80}
                  className="origin-[48%_40%] scale-[1.9] object-cover grayscale-[0.3] contrast-[1.05]"
                />
                <span aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.15)_0_1px,transparent_1px_3px)]" />
                {/* Detected face */}
                <motion.div
                  ref={face}
                  aria-hidden
                  initial={{ opacity: 0, scale: 1.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...d(0.25), ease: "easeOut" }}
                  className="absolute left-[32%] top-[31%] h-[32%] w-[31%] border-[1.5px] border-cobalt"
                >
                  <span className="osd absolute -top-5 left-[-1.5px] bg-cobalt px-1 text-[10px] text-snow">svetha</span>
                </motion.div>
                <figcaption className="osd absolute inset-x-2 bottom-2 flex justify-between text-[10px] text-snow/80">
                  <span>ID: SV-0001</span>
                  <span>FACE CARD: ACCEPTED</span>
                </figcaption>
              </motion.figure>

              <h2 id="profile-title" className="sr-only">
                Profile — Svetha
              </h2>

              {(["left", "right"] as const).map((side) => (
                <div
                  key={side}
                  className={`flex flex-col justify-center gap-6 md:gap-8 md:row-start-1 ${side === "left" ? "md:col-start-1" : "md:col-start-3"}`}
                >
                  {PANELS.filter((p) => p.side === side).map((p) => {
                    const i = PANELS.indexOf(p);
                    return (
                      <motion.section
                        key={p.id}
                        ref={(el) => {
                          panels.current[p.id] = el;
                        }}
                        aria-labelledby={`panel-${p.id}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={d(0.35 + i * 0.1)}
                        className="relative max-w-md border-l-[1.5px] border-cobalt pl-4 md:border md:border-cobalt/35 md:bg-ink/70 md:p-5"
                      >
                        <h3 id={`panel-${p.id}`} className="osd mb-3 inline-block bg-cobalt px-1.5 py-0.5 text-[11px] text-snow">
                          {p.tag}
                        </h3>
                        <PanelBody id={p.id} />
                      </motion.section>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="osd mt-6 flex items-center justify-between text-pearl/70">
            <span>
              TC <Timecode start={2 * 3600} />
            </span>
            <span>SVETHA_01.JPG</span>
          </div>
        </div>
      )}
    </dialog>
  );
}

function PanelBody({ id }: { id: PanelId }) {
  if (id === "about") return <p className="text-[15px] leading-relaxed text-pearl/90">{profile.about}</p>;
  if (id === "skills" || id === "software") {
    const list = id === "skills" ? profile.skills : profile.software;
    return (
      <ul className="font-mono text-[12px] leading-6 text-pearl/85">
        {list.map((s, i) => (
          <li key={s}>
            <span className="mr-2 text-cobalt/60">{String(i + 1).padStart(2, "0")}</span>
            {s}
          </li>
        ))}
      </ul>
    );
  }
  if (id === "experience") {
    return (
      <ul className="space-y-3">
        {profile.experience.map((x) => (
          <li key={x.title + x.place}>
            <p className="font-display text-xl leading-tight">{x.title}</p>
            <p className="osd mt-1 text-[11px] text-pearl/60">
              {x.place} · {x.years}
            </p>
            <ul className="mt-2 space-y-1 text-[14px] leading-snug text-pearl/85">
              {x.points.map((pt) => (
                <li key={pt} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2 before:bg-cobalt">
                  {pt}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="space-y-4">
      {profile.education.map((e) => (
        <li key={e.title}>
          <p className="font-display text-xl leading-tight">{e.title}</p>
          <p className="mt-1 text-[14px] leading-snug text-pearl/85">{e.place}</p>
          <p className="osd mt-1 text-[11px] text-pearl/60">
            {e.years}
            {e.note && <span className="ml-2 text-cobalt">· {e.note}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}
