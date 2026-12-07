import Image from "next/image";
import { ImageIcon } from "./icons";

type PhotoProps = {
  src: string | null | undefined;
  alt: string;
  /** Shown on the placeholder until a real photo is set */
  label: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Fills its parent (which must be `relative` with a size).
 * Shows the photo when `src` is set, otherwise a labelled placeholder.
 */
export function Photo({ src, alt, label, className = "", sizes = "100vw", priority }: PhotoProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center bg-photo bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.22)_0_2px,transparent_2px_16px)] ${className}`}
    >
      <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-paper/80 px-3 py-1.5 text-[13px] text-muted">
        <ImageIcon className="h-4 w-4 text-gold" />
        {label}
      </span>
    </div>
  );
}
