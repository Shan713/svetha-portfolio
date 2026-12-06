/** Editorial section heading: a film-frame index, a mono kicker and a Bodoni title. */
export function SectionHeading({
  id,
  index,
  kicker,
  title,
  className = "",
}: {
  id: string;
  index: string;
  kicker: string;
  title: string;
  className?: string;
}) {
  return (
    <header className={className}>
      <p className="kicker flex items-center gap-3">
        <span className="text-maroon-hi">{index}</span>
        <span aria-hidden className="h-px w-10 bg-pearl/25" />
        {kicker}
      </p>
      <h2 id={id} className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95] font-normal tracking-[-0.01em]">
        {title}
      </h2>
    </header>
  );
}
