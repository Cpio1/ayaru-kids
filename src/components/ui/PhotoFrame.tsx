import { asset } from "@/lib/asset";

export type FrameShape = "arch" | "flower" | "cloud" | "blob-1" | "blob-2" | "blob-3" | "ticket";

type Props = {
  shape: FrameShape;
  src?: string | null;
  alt: string;
  className?: string;
  /** Background shown behind / instead of the photo */
  fill?: string;
  /** Illustration shown when no photo has been added yet */
  placeholder?: React.ReactNode;
  priority?: boolean;
  sizes?: string;
};

/** A photo clipped into a playful shape. Falls back to an illustration — never a broken image. */
export function PhotoFrame({ shape, src, alt, className = "", fill = "#FFFAF0", placeholder, priority }: Props) {
  return (
    <div
      className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative "}overflow-hidden ${className}`}
      style={{ clipPath: `url(#clip-${shape})`, WebkitClipPath: `url(#clip-${shape})`, background: fill }}
    >
      {src ? (
        // Plain <img>: static export + basePath friendly, lazy-loaded unless priority.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(src)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center">{placeholder}</div>
      )}
    </div>
  );
}
