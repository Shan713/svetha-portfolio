import Image from "next/image";

/**
 * Shows a whole picture inside a frame of any shape: the image is fitted (never cropped) and a soft,
 * blurred copy of it fills any space left around it. Place inside a positioned element with a size.
 */
export function FitImage({
  src,
  alt,
  sizes,
  quality = 80,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  quality?: number;
  priority?: boolean;
  /** Extra classes for the fitted image (filters, hover effects, animation hooks). */
  className?: string;
}) {
  return (
    <>
      <Image src={src} alt="" aria-hidden fill sizes="64px" quality={40} className="scale-110 object-cover opacity-50 blur-xl" />
      <Image src={src} alt={alt} fill sizes={sizes} quality={quality} priority={priority} className={`object-contain ${className}`} />
    </>
  );
}
