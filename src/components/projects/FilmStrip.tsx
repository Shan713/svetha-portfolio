import Image from "next/image";
import type { Project } from "@/content/projects";
import { FrameLink } from "./FrameLink";

/**
 * One continuously moving strip of 35mm-style film. The frame set is rendered twice so the
 * loop is seamless; the second copy is hidden from assistive tech and the tab order.
 */
export function FilmStrip({
  projects,
  variant,
  direction,
  duration = 70,
  tilt = 0,
  stock = "SVAN 400",
}: {
  projects: Project[];
  variant: "a" | "b";
  direction: "left" | "right";
  duration?: number;
  tilt?: number;
  stock?: string;
}) {
  const sets = [0, 1];
  return (
    <div
      className="film-strip group/strip relative -mx-[5vw] overflow-clip shadow-[0_24px_40px_-22px_rgb(30_20_10/0.55)]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div
        className="film-track flex w-max"
        style={{ animationDuration: `${duration}s`, animationDirection: direction === "left" ? "normal" : "reverse" }}
      >
        {sets.map((set) => (
          <ul key={set} className="flex shrink-0" aria-hidden={set === 1 || undefined}>
            {projects.map((p, i) => {
              const img = variant === "a" ? p.cover : p.frames.b;
              const frameNo = `${(i + 1) * 2 - (variant === "a" ? 1 : 0)}${variant === "a" ? "" : "A"}`;
              return (
                <li key={p.slug} className="film-cell film-base relative flex flex-col px-[7px]">
                  <div className="sprockets" aria-hidden />
                  <div className="edge-print flex justify-between px-1 pb-1" aria-hidden>
                    <span>{stock}</span>
                    <span>▸ {frameNo}</span>
                  </div>
                  <FrameLink
                    href={`/projects/${p.slug}`}
                    src={img.src}
                    label={`ROLL ${p.roll} · ${p.title.toUpperCase()}`}
                    tabIndex={set === 1 ? -1 : undefined}
                    ariaLabel={`Roll ${p.roll}: ${p.title} — ${p.kicker}`}
                    className="group/frame relative block aspect-[4/3] h-[clamp(170px,27vh,290px)] overflow-hidden rounded-[2px] bg-carbon outline-offset-2 shadow-[0_0_0_1px_rgb(0_0_0/0.7)]"
                  >
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 390px, 230px"
                      quality={70}
                      className="object-cover transition-[transform,filter] duration-700 ease-[var(--ease-develop)] group-hover/frame:scale-[1.04] group-focus-visible/frame:scale-[1.04] [filter:sepia(0.1)_contrast(1.04)_saturate(0.95)]"
                    />
                    {/* Emulsion: soft corner fall-off and a faint warm cast */}
                    <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_50%,transparent_60%,rgb(20_10_0/0.35))]" />
                    {/* Caption slides up on hover/focus */}
                    <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/90 to-transparent p-3 pt-10 text-left transition-transform duration-500 ease-[var(--ease-develop)] group-hover/frame:translate-y-0 group-focus-visible/frame:translate-y-0">
                      <span className="osd block text-[10px] text-snow/70">Frame {p.roll}</span>
                      <span className="block font-display text-lg leading-tight text-snow">{p.title}</span>
                      <span className="osd mt-1 block text-[10px] text-[#f0a13a]">View ▸</span>
                    </span>
                  </FrameLink>
                  <div className="edge-print flex justify-between px-1 pt-1" aria-hidden>
                    <span>{p.roll}</span>
                    <span>◂ SAFETY FILM 135</span>
                  </div>
                  <div className="sprockets" aria-hidden />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      <span aria-hidden className="film-glare" />
    </div>
  );
}
