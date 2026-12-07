import { Suspense } from "react";
import { FitImage } from "@/components/FitImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projects } from "@/content/projects";
import { HERO_FRAME_CSS } from "@/lib/heroRect";
import { BoardGallery } from "@/components/projects/BoardGallery";
import { EndOfRoll } from "@/components/projects/EndOfRoll";
import { MiniRoll } from "@/components/projects/MiniRoll";
import { Develop } from "@/components/Develop";
import { Brackets } from "@/components/camera/Brackets";
import { CloseProject } from "@/components/projects/CloseProject";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

const ACCENT = { maroon: "#9b2a3f", green: "#8a9a6f", brown: "#b07a52", blue: "#6f86b8" } as const;

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // URL data is read inside Suspense so the route shell stays shared and navigation is instant.
  return (
    <Suspense fallback={<main id="main" className="h-[100svh] bg-ink" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const accent = ACCENT[p.accent];

  return (
    <main id="main" style={{ ["--accent" as string]: accent }}>
      {/* ── Hero: the frame on the light table ── */}
      <section aria-labelledby="project-title" className="relative h-[100svh] min-h-[560px] overflow-clip bg-carbon">
        {/* The frame, opened up to fill the page */}
        <div data-hero-frame className="absolute" style={HERO_FRAME_CSS}>
          {/* Blurred fill behind the cover so the whole picture shows, whatever its shape */}
          <FitImage src={p.cover.src} alt={`${p.title} — cover`} priority sizes="100vw" quality={85} />
          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.45)_0%,transparent_22%,transparent_50%,rgb(0_0_0/0.7)_100%)]" />
          <Brackets className="m-[clamp(16px,3vw,40px)] mt-20 text-snow/70" size="26px" thickness={1.5} />
        </div>

        <div className="osd absolute left-[var(--gutter)] top-20 z-10 text-[11px] text-snow/80">
          <Link href="/#projects" className="transition-colors hover:text-snow">
            ◂ All frames
          </Link>
          <span className="ml-5 text-snow/60">
            Frame {p.roll} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-[8svh] z-10 px-[var(--gutter)] text-center">
          <p className="kicker !text-snow/80">{p.kicker}</p>
          <h1 id="project-title" className="mx-auto mt-3 max-w-6xl font-display text-[clamp(2.8rem,9vw,8.5rem)] leading-[0.9] text-snow">
            {p.title}
          </h1>
        </div>
      </section>

      {/* ── 01 Project ── */}
      <Chapter index="01" label="The project">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <Develop>
            <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.15]">{p.summary}</p>
            <dl className="mt-10 border-t border-pearl/15">
              {p.facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-6 border-b border-pearl/15 py-3">
                  <dt className="osd text-[11px] text-pearl/50">{f.label}</dt>
                  <dd className="text-right text-[15px]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Develop>
          <Develop delay={120} className="space-y-5 text-[17px] leading-relaxed text-pearl/85 lg:pt-2">
            {p.description.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </Develop>
        </div>
      </Chapter>

      {/* ── 02 Inspiration & concept ── */}
      <Chapter index="02" label="Inspiration & concept">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Develop className="space-y-6">
            {p.concept.map((t, k) => (
              <p key={t} className={k === 0 ? "font-display text-[clamp(1.4rem,2.4vw,2.1rem)] leading-[1.25]" : "text-[17px] leading-relaxed text-pearl/80"}>
                {t}
              </p>
            ))}
          </Develop>
          <Develop delay={150} className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] rotate-[1.5deg] bg-polaroid p-3 pb-14 shadow-[0_30px_60px_-20px_black]">
              <div className="relative size-full overflow-hidden">
                <FitImage src={p.frames.b.src} alt={`${p.title} — detail`} sizes="(min-width: 1024px) 360px, 80vw" />
              </div>
              <p className="absolute inset-x-0 bottom-3 text-center font-hand text-2xl text-carbon/80">{p.title.split(":")[0].toLowerCase()}</p>
            </div>
          </Develop>
        </div>
      </Chapter>

      {/* ── 03 Process ── */}
      {p.process.length > 0 && (
        <Chapter index="03" label="Design process" note={`${p.process.length} frames — tap any to open the loupe`}>
          <BoardGallery boards={p.process} layout="boards" />
        </Chapter>
      )}

      {/* ── 04 Final photographs ── */}
      <Chapter index="04" label="Final photographs">
        <BoardGallery boards={p.finals} layout="finals" startFrame={p.process.length + 1} />
        {p.credits && (
          <ul className="osd mt-14 space-y-1 border-t border-pearl/15 pt-6 text-[11px] text-pearl/55">
            {p.credits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        )}
      </Chapter>

      <CloseProject />
      <EndOfRoll next={next} />
      <MiniRoll current={p.slug} />
    </main>
  );
}

function Chapter({ index, label, note, children }: { index: string; label: string; note?: string; children: React.ReactNode }) {
  return (
    <section aria-label={label} className="mx-auto max-w-7xl px-[var(--gutter)] py-[clamp(72px,12vh,140px)]">
      <header className="mb-12 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-pearl/15 pb-4">
        <span className="osd text-[11px] text-[var(--accent)]">{index}</span>
        <h2 className="font-display text-[clamp(1.8rem,3.4vw,3rem)]">{label}</h2>
        {note && <span className="osd ml-auto text-[10px] text-pearl/45">{note}</span>}
      </header>
      {children}
    </section>
  );
}
