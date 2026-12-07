"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { heroFrameRect } from "@/lib/heroRect";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Open = (args: { src: string; from: DOMRect; href: string; label: string }) => void;
type Rewind = (href: string) => void;

const Ctx = createContext<{ openFrame: Open; rewind: Rewind }>({ openFrame: () => {}, rewind: () => {} });
export const useFilmTransition = () => useContext(Ctx);

/**
 * Page transitions with a photographic metaphor:
 * - openFrame: a film frame is lifted off the strip and enlarged onto the light table (the project hero).
 * - rewind: the film is wound back — a fast horizontal streak and a shutter close — before returning to the contact sheet.
 */
export function FilmTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const layer = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const streak = useRef<HTMLDivElement>(null);
  const pending = useRef<null | "frame" | "rewind">(null);
  const reduced = usePrefersReducedMotion();

  const openFrame = useCallback<Open>(
    ({ src, from, href, label: text }) => {
      const L = layer.current, I = img.current;
      if (reduced || !L || !I) return router.push(href);
      router.prefetch(href);
      I.src = src;
      if (label.current) label.current.textContent = text;
      const to = heroFrameRect();
      pending.current = "frame";
      gsap.killTweensOf([L, I]);
      gsap.set(L, { autoAlpha: 1, pointerEvents: "auto" });
      gsap.set(I, { autoAlpha: 1, left: from.left, top: from.top, width: from.width, height: from.height, filter: "brightness(1)" });
      gsap
        .timeline()
        .fromTo(L, { backgroundColor: "rgba(11,10,9,0)" }, { backgroundColor: "rgba(11,10,9,1)", duration: 0.5, ease: "power2.out" }, 0)
        .to(I, { left: to.left, top: to.top, width: to.width, height: to.height, duration: 0.85, ease: "expo.inOut" }, 0)
        .to(I, { filter: "brightness(1.6)", duration: 0.12, yoyo: true, repeat: 1 }, 0.72) // exposure blink as it lands
        .fromTo(label.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.3)
        .add(() => router.push(href, { scroll: false }));
    },
    [reduced, router],
  );

  const rewind = useCallback<Rewind>(
    (href) => {
      const L = layer.current, S = streak.current;
      if (reduced || !L || !S) return router.push(href);
      pending.current = "rewind";
      gsap.set(L, { autoAlpha: 1, pointerEvents: "auto", backgroundColor: "rgba(11,10,9,0)" });
      gsap.set(img.current, { autoAlpha: 0 });
      if (label.current) label.current.textContent = "◂◂ REWINDING";
      gsap
        .timeline()
        .to(L, { backgroundColor: "rgba(11,10,9,1)", duration: 0.45, ease: "power2.in" }, 0)
        .fromTo(S, { autoAlpha: 0, backgroundPositionX: "0px" }, { autoAlpha: 1, backgroundPositionX: "2400px", duration: 0.9, ease: "power2.in" }, 0)
        .fromTo(label.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.1)
        .add(() => router.push(href, { scroll: false }));
    },
    [reduced, router],
  );

  // Once the new route has rendered, develop it out from under the layer.
  useEffect(() => {
    if (!pending.current) return;
    const kind = pending.current;
    pending.current = null;
    const L = layer.current;
    // The new page streams in; hold the layer until its landing element exists (max ~2s).
    const target = kind === "frame" ? "[data-hero-frame] img" : "#projects";
    const t0 = performance.now();
    let id = 0;
    const reveal = () => {
      const el = document.querySelector<HTMLImageElement>(target);
      const ready = el && (!(el instanceof HTMLImageElement) || el.complete);
      if (!ready && performance.now() - t0 < 2000) {
        id = requestAnimationFrame(reveal);
        return;
      }
      gsap
        .timeline()
        .to([label.current, streak.current], { autoAlpha: 0, duration: 0.2 }, 0)
        .to(img.current, { autoAlpha: 0, duration: kind === "frame" ? 0.5 : 0.01, delay: kind === "frame" ? 0.15 : 0 }, 0)
        .to(L, { autoAlpha: 0, duration: 0.6, ease: "power2.out" }, kind === "frame" ? 0.2 : 0.15)
        .set(L, { pointerEvents: "none" });
    };
    id = requestAnimationFrame(reveal);
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <Ctx.Provider value={{ openFrame, rewind }}>
      {children}
      <div ref={layer} aria-hidden className="invisible pointer-events-none fixed inset-0 z-[70] opacity-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- a single transient clone of an already-loaded image */}
        <img ref={img} alt="" className="absolute object-contain" />
        <div
          ref={streak}
          className="absolute inset-x-0 top-1/2 h-40 -translate-y-1/2 opacity-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(236,230,218,0.08) 0 2px, transparent 2px 40px), linear-gradient(180deg, transparent, rgba(107,26,42,0.55) 30%, rgba(107,26,42,0.55) 70%, transparent)",
          }}
        />
        <span ref={label} className="osd absolute bottom-8 left-1/2 -translate-x-1/2 text-snow/80" />
      </div>
    </Ctx.Provider>
  );
}
