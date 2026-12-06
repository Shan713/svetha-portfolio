"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Timecode } from "@/components/camera/Timecode";
import { Brackets } from "@/components/camera/Brackets";
import { LogoStory } from "@/components/LogoStory";

export function Viewfinder() {
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      // Power on → frame lines snap in → focus is acquired on the logo.
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(q(".vf-osd"), { opacity: 0, duration: 0.5, stagger: 0.05 })
        .from(q(".vf-bracket"), { scale: 1.25, opacity: 0, duration: 0.7, ease: "expo.out" }, "<0.1")
        .fromTo(q(".vf-logo"), { filter: "blur(18px)", scale: 1.06, opacity: 0.4 }, { filter: "blur(0px)", scale: 1, opacity: 1, duration: 1.6, ease: "power2.inOut" }, "<0.2")
        .to(q(".vf-focus"), { borderColor: "#8fa56f", duration: 0.12, repeat: 3, yoyo: true }, ">-0.2")
        .from(q(".vf-tag"), { opacity: 0, y: 8, duration: 0.6 }, "<");

      // Scrolling pulls focus away and pushes the frame lines outward, as if lowering the camera.
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(q(".vf-logo"), { filter: "blur(10px)", scale: 0.92, opacity: 0.2, ease: "none" }, 0)
        .to(q(".vf-frame"), { scale: 1.08, opacity: 0.4, ease: "none" }, 0)
        .to(q(".vf-scene"), { scale: 1.12, ease: "none" }, 0);
    },
    { scope: root, dependencies: [reduced] },
  );

  // A slow breathing exposure on the background scene.
  useEffect(() => {
    if (reduced) return;
    const t = gsap.to(".vf-scene-img", { opacity: 0.24, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" });
    return () => {
      t.kill();
    };
  }, [reduced]);

  return (
    <section
      id="home"
      ref={root}
      aria-label="SVAN — viewfinder"
      className="vignette relative flex h-[100svh] min-h-[560px] flex-col overflow-clip bg-ink"
    >
      {/* Out-of-focus scene behind the lens */}
      <div className="vf-scene absolute inset-0" aria-hidden>
        <Image
          src="/images/frames/analogue-nostalgia-a.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="vf-scene-img scale-110 object-cover opacity-[0.16] blur-2xl brightness-75 saturate-[0.8]"
        />
      </div>
      <div className="leak -left-40 top-1/4 h-[60%] w-[50%]" aria-hidden />

      {/* Top OSD */}
      <div className="osd relative z-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-[var(--gutter)] pt-5 text-pearl">
        <Readout label="FPS" value="24.00" />
        <Readout label="Shutter" value="1/50" />
        <Readout label="Iris" value="2.8" className="max-sm:hidden" />
        <Readout label="ISO" value="400" />
        <Readout label="WB" value="5600K" className="max-sm:hidden" />
        <span className="vf-osd flex items-center gap-2" aria-label="Battery full">
          <span aria-hidden className="relative inline-flex h-2.5 w-6 items-center gap-px border border-pearl/80 p-px after:absolute after:-right-1 after:h-1 after:w-0.5 after:bg-pearl/80">
            <i className="h-full flex-1 bg-pearl" />
            <i className="h-full flex-1 bg-pearl" />
            <i className="h-full flex-1 bg-pearl" />
          </span>
        </span>
      </div>

      {/* Frame */}
      <div className="relative z-10 flex flex-1 px-[var(--gutter)] py-4">
        <div className="vf-frame relative flex flex-1 items-center justify-center">
          <Brackets className="vf-bracket" />

          {/* Exposure scale */}
          <div aria-hidden className="vf-osd osd absolute top-3 left-1/2 hidden -translate-x-1/2 items-end gap-3 text-[10px] text-pearl/70 sm:flex">
            {["-2", "·", "-1", "·", "0", "·", "+1", "·", "+2"].map((t, i) => (
              <span key={i} className={i === 4 ? "relative text-pearl after:absolute after:-top-2 after:left-1/2 after:h-1.5 after:w-px after:bg-rec" : ""}>
                {t}
              </span>
            ))}
          </div>

          <div className="relative px-[clamp(16px,4vw,56px)] py-[clamp(18px,3vw,40px)] text-center">
            {/* Autofocus box — locks onto the logo, then confirms in green */}
            <span aria-hidden className="vf-focus pointer-events-none absolute inset-0 border border-pearl/35" />
            <span aria-hidden className="osd absolute -top-5 left-0 text-[9px] text-pearl/55">AF · Face/Eye</span>
            <LogoStory heading placement="hero" logoClassName="w-[clamp(240px,46vw,620px)]" />
            <p className="vf-tag kicker mt-5 !text-pearl/80">
              Svetha <span className="mx-2 text-maroon-hi">/</span> Knitwear Designer
            </p>
          </div>
        </div>
      </div>

      {/* Bottom OSD */}
      <div className="osd relative z-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-[var(--gutter)] pb-5 text-pearl">
        <Readout label="FCL" value="50.0mm" className="max-sm:hidden" />
        <span className="vf-osd text-pearl">A001 C007</span>
        <span className="vf-osd flex items-center gap-2 text-rec">
          <span aria-hidden className="size-2.5 animate-blink rounded-full bg-rec" />
          REC
        </span>
        <Readout label="Media" value="0.45 h" className="max-md:hidden" />
        <span className="vf-osd">
          <span className="mr-1.5 text-[0.75em] text-pearl/60">TC</span>
          <Timecode />
        </span>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("#profile")}
        className="osd absolute bottom-16 left-1/2 z-10 -translate-x-1/2 text-[10px] text-pearl/60 transition-colors hover:text-pearl sm:bottom-20"
      >
        <span className="block animate-bounce">▾</span>
        Advance film
      </button>
    </section>
  );
}

function Readout({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <span className={`vf-osd ${className}`}>
      <span className="mr-1.5 text-[0.75em] text-pearl/60">{label}</span>
      {value}
    </span>
  );
}
