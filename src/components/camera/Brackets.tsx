/** Four L-shaped focus brackets at the corners of the parent (which must be positioned). */
export function Brackets({
  className = "",
  size = "clamp(28px,5vw,64px)",
  color = "currentColor",
  thickness = 2,
}: {
  className?: string;
  size?: string;
  color?: string;
  thickness?: number;
}) {
  const t = `${thickness}px`;
  const corners: React.CSSProperties[] = [
    { left: 0, top: 0, borderLeftWidth: t, borderTopWidth: t },
    { right: 0, top: 0, borderRightWidth: t, borderTopWidth: t },
    { left: 0, bottom: 0, borderLeftWidth: t, borderBottomWidth: t },
    { right: 0, bottom: 0, borderRightWidth: t, borderBottomWidth: t },
  ];
  return (
    <>
      {corners.map((c, i) => (
        <span
          key={i}
          aria-hidden
          className={`pointer-events-none absolute border-0 border-solid ${className}`}
          style={{ ...c, width: size, height: size, borderColor: color }}
        />
      ))}
    </>
  );
}
