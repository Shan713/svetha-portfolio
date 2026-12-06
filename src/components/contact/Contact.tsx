"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { contact, site } from "@/content/site";
import { Brackets } from "@/components/camera/Brackets";
import { Timecode } from "@/components/camera/Timecode";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const ROWS = [
  { key: "email", label: "E-mail", value: contact.email, href: `mailto:${contact.email}`, icon: "✉" },
  { key: "phone", label: "Phone", value: contact.phone, href: contact.phoneHref, icon: "☎" },
  { key: "linkedin", label: "LinkedIn", value: contact.linkedinLabel, href: contact.linkedin, icon: "in", external: true },
] as const;

export function Contact() {
  const [open, setOpen] = useState(false);
  return (
    <section id="contact" aria-labelledby="contact-heading" className="vignette relative flex min-h-[100svh] flex-col overflow-clip bg-ink">
      <div className="osd relative z-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-[var(--gutter)] pt-20 text-pearl">
        <span><span className="mr-1.5 text-[0.75em] text-pearl/60">MODE</span>SETUP</span>
        <span className="max-sm:hidden"><span className="mr-1.5 text-[0.75em] text-pearl/60">ISO</span>AUTO</span>
        <span><span className="mr-1.5 text-[0.75em] text-pearl/60">WB</span>☀ 5600K</span>
        <span className="flex items-center gap-2 text-rec"><span aria-hidden className="size-2.5 animate-blink rounded-full bg-rec" />STBY</span>
      </div>

      <div className="relative z-10 flex flex-1 px-[var(--gutter)] py-4">
        <div className="relative flex flex-1 flex-col items-center justify-center gap-8 text-center">
          <Brackets />
          <p className="kicker"><span className="text-maroon-hi">05</span> &nbsp;— Contact</p>
          <h2 id="contact-heading" className="max-w-4xl font-display text-[clamp(2.8rem,8vw,7rem)] leading-[0.92]">
            Let’s make the next frame together.
          </h2>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className="osd group inline-flex items-center gap-3 border border-pearl/40 bg-ink/60 px-5 py-3.5 text-pearl transition-colors hover:border-pearl hover:bg-pearl hover:text-ink"
          >
            <span aria-hidden className="grid size-5 place-items-center rounded-sm border border-current text-[10px]">≡</span>
            Contact settings
          </button>
        </div>
      </div>

      <footer className="osd relative z-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-[var(--gutter)] pb-5 text-[11px] text-pearl/70">
        <span>© {site.name} — {site.designer}</span>
        <span className="max-sm:hidden">All frames shot on curiosity</span>
        <span><span className="mr-1.5 text-pearl/50">TC</span><Timecode start={23 * 3600 + 59 * 60} /></span>
      </footer>

      <SettingsMenu open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

/** A camera "SETUP" menu: tab rail on the left, a highlighted row cursor, ▲▼ to move, OK to open. */
function SettingsMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const rows = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);
  const [cursor, setCursor] = useState(0);
  const [copied, setCopied] = useState(false);
  const { stop, start } = useSmoothScroll();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      stop();
      setCursor(0);
      requestAnimationFrame(() => rows.current[0]?.focus());
    }
    if (!open && d.open) {
      d.close();
      start();
    }
  }, [open, stop, start]);

  const total = ROWS.length + 1; // + copy row
  const move = (d: number) => {
    const next = (cursor + d + total) % total;
    setCursor(next);
    rows.current[next]?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const rowCls = (i: number) =>
    `flex w-full items-center gap-4 px-4 py-3.5 text-left outline-none transition-colors ${
      cursor === i ? "bg-maroon text-snow" : "text-snow/85 hover:bg-snow/5"
    }`;

  return (
    <dialog
      ref={ref}
      aria-labelledby="settings-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          move(1);
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          move(-1);
        }
      }}
      className="m-auto w-[min(560px,calc(100vw-32px))] overflow-visible bg-transparent p-0 text-snow backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, scaleY: 0.02, scaleX: 0.9 }}
            animate={reduced ? { opacity: 1 } : { opacity: [0, 1, 0.7, 1], scaleY: 1, scaleX: 1 }}
            transition={{ duration: reduced ? 0.01 : 0.4, ease: [0.7, 0, 0.2, 1] }}
            className="relative flex border border-snow/30 bg-[#0e0d0c]/95 shadow-[0_0_0_4px_#000,0_40px_80px_-20px_#000]"
          >
            {/* LCD scanlines */}
            <span aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.025)_0_1px,transparent_1px_3px)]" />
            {/* Tab rail */}
            <ul aria-hidden className="flex flex-col border-r border-snow/15 font-lcd text-xl">
              {["◉", "▶", "⚙", "✉"].map((t, i) => (
                <li key={t} className={`grid size-12 place-items-center ${i === 3 ? "bg-snow text-carbon" : "text-snow/40"}`}>{t}</li>
              ))}
            </ul>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between border-b border-snow/15 px-4 py-2.5 font-lcd text-xl leading-none">
                <h3 id="settings-title">SETUP ▸ CONTACT</h3>
                <span className="text-snow/50">4/4</span>
              </div>
              <ul role="menu" aria-label="Contact Svetha" className="py-1 font-lcd text-[22px] leading-none">
                {ROWS.map((r, i) => (
                  <li key={r.key} role="none">
                    <a
                      role="menuitem"
                      ref={(el) => {
                        rows.current[i] = el;
                      }}
                      href={r.href}
                      {...("external" in r ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      onFocus={() => setCursor(i)}
                      onMouseEnter={() => setCursor(i)}
                      className={rowCls(i)}
                    >
                      <span aria-hidden className="w-6 text-center text-lg">{r.icon}</span>
                      <span className="w-24 shrink-0 uppercase">{r.label}</span>
                      <span className="min-w-0 flex-1 truncate font-mono text-[13px] tracking-wide">{r.value}</span>
                      <span aria-hidden>▸</span>
                    </a>
                  </li>
                ))}
                <li role="none">
                  <button
                    role="menuitem"
                    type="button"
                    ref={(el) => {
                      rows.current[ROWS.length] = el;
                    }}
                    onClick={copy}
                    onFocus={() => setCursor(ROWS.length)}
                    onMouseEnter={() => setCursor(ROWS.length)}
                    className={rowCls(ROWS.length)}
                  >
                    <span aria-hidden className="w-6 text-center text-lg">⧉</span>
                    <span className="w-24 shrink-0 uppercase">Copy</span>
                    <span className="min-w-0 flex-1 truncate font-mono text-[13px] tracking-wide" aria-live="polite">
                      {copied ? "E-mail copied ✓" : "Copy e-mail address"}
                    </span>
                    <span aria-hidden>▸</span>
                  </button>
                </li>
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-snow/15 px-4 py-2.5 font-lcd text-lg leading-none text-snow/60">
                <span>▲▼ SELECT · ● OK</span>
                <button type="button" onClick={onClose} className="border border-snow/30 px-2 py-1 text-snow hover:bg-snow hover:text-carbon">
                  MENU ✕
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
