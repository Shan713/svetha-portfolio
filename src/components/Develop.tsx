"use client";

import { createElement, useEffect, useState } from "react";

/**
 * Reveals its children the way a print comes up in the developer tray:
 * from washed-out and soft to full contrast. CSS does the work; this only flips a flag.
 */
export function Develop({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "figure" | "section" | "li";
  delay?: number;
}) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el]);
  return createElement(
    Tag,
    { ref: setEl, "data-developed": shown, style: { transitionDelay: `${delay}ms` }, className: `develop ${className}` },
    children,
  );
}
