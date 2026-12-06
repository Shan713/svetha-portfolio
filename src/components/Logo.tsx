/**
 * Svetha's handwritten "Svan" signature. It is drawn as a mask filled with the current text
 * colour, so one transparent image works in black on paper and in white over photographs.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Svan"
      className={`inline-block aspect-[1232/683] bg-current align-middle ${className}`}
      style={{
        maskImage: "url(/images/logo/svan-signature.webp)",
        WebkitMaskImage: "url(/images/logo/svan-signature.webp)",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
