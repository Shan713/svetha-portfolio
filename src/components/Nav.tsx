"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/content/site";
import { LogoStory } from "./LogoStory";
import { useSmoothScroll } from "./providers/SmoothScroll";

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useSmoothScroll();
  const [scrolledPast, setScrolledPast] = useState(false);
  const [section, setSection] = useState<string>("home");
  // Off the home page the bar is always shown and "Projects" is where you are.
  const revealed = !isHome || scrolledPast;
  const active = isHome ? section : "projects";

  // Reveal once the visitor scrolls past the first part of the viewfinder.
  useEffect(() => {
    if (!isHome) return;
    // Sections stream in after the nav mounts, so look them up on each scroll rather than once.
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolledPast(window.scrollY > window.innerHeight * 0.35);
      const mid = window.innerHeight * 0.45;
      for (const n of navItems) {
        const r = document.getElementById(n.id)?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom > mid) {
          setSection(n.id);
          break;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Content loading in (images, streamed sections) moves sections without a scroll event.
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [isHome]);

  const go = (id: string) => (e: React.MouseEvent) => {
    if (!isHome) return; // normal navigation to /#id
    e.preventDefault();
    scrollTo(id === "home" ? 0 : `#${id}`);
    history.replaceState(null, "", id === "home" ? "/" : `/#${id}`);
    setSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,opacity] duration-500 ease-[var(--ease-develop)] ${
        revealed ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
      }`}
      // Keep it out of the tab order while hidden on the hero.
      inert={!revealed}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex items-center gap-4 border-b border-pearl/10 bg-ink/80 px-[var(--gutter)] py-3 backdrop-blur-md"
      >
        <div className="-my-1.5">
          <LogoStory placement="below" logoClassName="w-[68px] sm:w-[78px]" />
        </div>
        <span aria-hidden className="h-4 w-px bg-pearl/25" />
        <ul className="osd -mx-1 flex flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-3">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={item.id === "home" ? "/" : `/#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group flex items-center gap-1.5 px-1 py-1 whitespace-nowrap transition-colors ${
                    isActive ? "text-pearl" : "text-pearl-dim hover:text-pearl"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`size-1.5 rounded-full transition-colors ${isActive ? "bg-rec" : "bg-transparent group-hover:bg-pearl/40"}`}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
