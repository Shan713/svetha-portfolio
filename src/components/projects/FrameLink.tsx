"use client";

import Link from "next/link";
import { useRef } from "react";
import { useFilmTransition } from "@/components/providers/FilmTransition";

/**
 * A real link to a project page. Plain clicks lift the frame onto the light table first;
 * modified clicks (new tab etc.) and keyboard activation behave like any link.
 */
export function FrameLink({
  href,
  src,
  label,
  className,
  children,
  tabIndex,
  ariaLabel,
}: {
  href: string;
  src: string;
  label: string;
  className?: string;
  children: React.ReactNode;
  tabIndex?: number;
  ariaLabel?: string;
}) {
  const { openFrame } = useFilmTransition();
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <Link
      ref={ref}
      href={href}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const img = ref.current?.querySelector("img");
        if (!img) return;
        e.preventDefault();
        openFrame({ src: img.currentSrc || src, from: img.getBoundingClientRect(), href, label });
      }}
    >
      {children}
    </Link>
  );
}
