"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { vision } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export function Vision() {
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
      // The Polaroid is dropped onto the table, then the image develops out of the chemistry.
      tl.from(q(".pol"), { y: 60, rotate: -9, opacity: 0, duration: 1.1, ease: "power3.out" })
        .fromTo(
          q(".pol-img"),
          { filter: "brightness(2.6) contrast(0.35) sepia(0.6) blur(3px)" },
          { filter: "brightness(1) contrast(1.02) sepia(0.12) blur(0px)", duration: 3.2, ease: "power1.inOut" },
          0.3,
        )
        .from(q(".pol-caption"), { opacity: 0, duration: 1 }, 2.4)
        .from(q(".v-line"), { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out" }, 0.4);
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section id="vision" ref={root} aria-labelledby="vision-heading" className="relative overflow-clip bg-ink px-[var(--gutter)] py-[clamp(96px,16vh,180px)]">
      <div className="leak left-1/3 -top-20 h-[40%] w-[40%]" aria-hidden />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24">
        {/* Polaroid */}
        <figure className="pol relative mx-auto w-full max-w-[min(440px,86vw)] -rotate-[3.5deg]">
          {/* masking tape */}
          <span aria-hidden className="absolute -top-4 left-1/2 z-10 h-8 w-28 -translate-x-1/2 rotate-[4deg] bg-[#e9dfc9]/70 shadow-sm [clip-path:polygon(3%_0,97%_4%,100%_100%,0_94%)]" />
          <div className="bg-polaroid p-[5.5%] pb-[22%] shadow-[0_40px_60px_-30px_rgb(40_30_20/0.55),0_2px_6px_rgb(0_0_0/0.12),0_2px_0_rgb(255_255_255/0.6)_inset]">
            <div className="relative aspect-square overflow-hidden bg-[#2a2420]">
              <Image
                src={vision.polaroid.src}
                alt={vision.polaroid.alt}
                fill
                sizes="(min-width: 1024px) 420px, 86vw"
                quality={80}
                className="pol-img origin-[47%_50%] scale-[1.7] object-cover object-[50%_50%] [filter:sepia(0.12)_contrast(1.02)]"
              />
              {/* instant-film sheen + soft vignette */}
              <span aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_40%,transparent_55%,rgb(40_20_10/0.45))]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />
            </div>
          </div>
          <figcaption className="pol-caption absolute inset-x-0 bottom-[6%] text-center font-hand text-[clamp(1.5rem,3.4vw,2.2rem)] leading-none text-carbon/80">
            {vision.polaroidCaption}
          </figcaption>
        </figure>

        {/* Philosophy */}
        <div>
          <SectionHeading id="vision-heading" index="04" kicker="Vision · Philosophy" title={vision.title} className="v-line" />
          <div className="mt-10 max-w-xl space-y-5 text-[18px] leading-[1.75] text-pearl/80">
            {vision.paragraphs.map((t, i) => (
              <p key={i} className={`v-line ${i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-pearl" : ""}`}>
                {t}
              </p>
            ))}
          </div>
          <p className="v-line osd mt-8 text-[10px] text-pearl/40">Fig. 04 — Instant film · 1 exposure remaining</p>
        </div>
      </div>
    </section>
  );
}
