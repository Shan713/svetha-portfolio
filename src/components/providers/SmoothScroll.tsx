"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type ScrollTo = (target: string | number | HTMLElement, opts?: { immediate?: boolean; offset?: number }) => void;
type Ctx = { scrollTo: ScrollTo; stop: () => void; start: () => void };

const ScrollCtx = createContext<Ctx>({ scrollTo: () => {}, stop: () => {}, start: () => {} });
export const useSmoothScroll = () => useContext(ScrollCtx);

function resolve(target: string | number | HTMLElement): number | HTMLElement | null {
  if (typeof target === "number" || target instanceof HTMLElement) return target;
  const el = document.querySelector<HTMLElement>(target);
  return el;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: false });
    lenisRef.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback<ScrollTo>((target, opts = {}) => {
    const t = resolve(target);
    if (t === null) return;
    const l = lenisRef.current;
    if (l) {
      l.scrollTo(t, { immediate: opts.immediate, offset: opts.offset ?? 0, duration: 1.4, easing: (x) => 1 - Math.pow(1 - x, 4) });
    } else {
      const top = typeof t === "number" ? t : t.getBoundingClientRect().top + window.scrollY + (opts.offset ?? 0);
      window.scrollTo({ top, behavior: "auto" });
    }
  }, []);

  // On every route change: jump to the hash target (e.g. back to /#projects) or the top.
  // Sections above the target may still be streaming in or loading images, so re-aim a few
  // times while the layout settles, stopping as soon as the visitor scrolls themselves.
  useEffect(() => {
    const hash = window.location.hash;
    let userScrolled = false;
    const onUser = () => (userScrolled = true);
    window.addEventListener("wheel", onUser, { passive: true, once: true });
    window.addEventListener("touchmove", onUser, { passive: true, once: true });
    window.addEventListener("keydown", onUser, { once: true });
    const aim = () => {
      if (userScrolled) return;
      lenisRef.current?.resize();
      scrollTo(hash || 0, { immediate: true });
    };
    const raf = requestAnimationFrame(aim);
    const timers = [120, 350, 800].map((ms) => setTimeout(aim, ms));
    const done = setTimeout(() => ScrollTrigger.refresh(), 900);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      clearTimeout(done);
      window.removeEventListener("wheel", onUser);
      window.removeEventListener("touchmove", onUser);
      window.removeEventListener("keydown", onUser);
    };
  }, [pathname, scrollTo]);

  const stop = useCallback(() => lenisRef.current?.stop(), []);
  const start = useCallback(() => lenisRef.current?.start(), []);

  return <ScrollCtx.Provider value={{ scrollTo, stop, start }}>{children}</ScrollCtx.Provider>;
}
