import Link from "next/link";
import { projects } from "@/content/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { FilmStrip } from "./FilmStrip";

export function Projects() {
  const reversed = [...projects].reverse();
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative overflow-clip py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-[var(--gutter)]">
        <SectionHeading id="projects-heading" index="03" kicker="Projects" title="The Frames" />
        <p className="max-w-sm text-[15px] leading-relaxed text-pearl/70">
          Each frame represents a distinct exploration, a coming together of possibilities, and a way of looking at complexity from a different perspective. Check out my projects!
        </p>
      </div>

      <div className="mt-14 space-y-8 md:space-y-12">
        <FilmStrip projects={projects} variant="a" direction="left" duration={64} tilt={-1.2} />
        <FilmStrip projects={reversed} variant="b" direction="right" duration={78} tilt={0.8} stock="SVAN 800T" />
      </div>

      {/* Index for keyboard and screen-reader users, and anyone who'd rather read a list */}
      <nav aria-label="All projects" className="mx-auto mt-16 max-w-7xl px-[var(--gutter)]">
        <ol className="grid gap-x-10 border-t border-pearl/15 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug} className="border-b border-pearl/15">
              <Link href={`/projects/${p.slug}`} className="group flex items-baseline gap-4 py-4">
                <span className="osd text-[11px] text-maroon-hi">{p.roll}</span>
                <span className="font-display text-xl transition-colors group-hover:text-pearl">{p.title}</span>
                <span className="osd ml-auto shrink-0 text-[10px] text-pearl/40 transition-colors group-hover:text-pearl">▸</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
}
