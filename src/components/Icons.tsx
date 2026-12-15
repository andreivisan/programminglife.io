import type { SocialId } from "@/data/site";

interface IconProps {
  className?: string;
}

/** Flat two-tone geometric emblem echoing Hudward's chevron mark (no gradients). */
export function HudwardIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="-10 -10 486 337"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        d="M0 317 156 70Q233-52 310 70L466 317H380L236.8 90Q233 84 229.2 90L86 317Z"
      />
      <path
        fill="#35B88A"
        stroke="#35B88A"
        strokeWidth="12"
        strokeLinejoin="round"
        d="M233 214 296 310H170Z"
      />
    </svg>
  );
}

/** Monochrome Hudward mark for colored badges where currentColor handles contrast. */
export function HudwardMonoIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="-10 -10 486 337"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        d="M0 317 156 70Q233-52 310 70L466 317H380L236.8 90Q233 84 229.2 90L86 317Z"
      />
      <path
        fill="currentColor"
        d="M233 220 292 310H174Z"
      />
    </svg>
  );
}

export function YouTubeIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.948C18.15 5.6 12 5.6 12 5.6s-6.15 0-7.86.453A2.75 2.75 0 0 0 2.2 8.001 28.7 28.7 0 0 0 1.75 12c0 1.38.15 2.72.45 3.999a2.75 2.75 0 0 0 1.94 1.948c1.71.453 7.86.453 7.86.453s6.15 0 7.86-.453a2.75 2.75 0 0 0 1.94-1.948c.3-1.279.45-2.619.45-3.999 0-1.38-.15-2.72-.45-3.999ZM10 15.05v-6.1L15.35 12 10 15.05Z" />
    </svg>
  );
}

export function GitHubIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M1.175 0C.526 0 0 .513 0 1.146v13.708C0 15.487.526 16 1.175 16h13.65c.65 0 1.175-.513 1.175-1.146V1.146C16 .513 15.475 0 14.825 0H1.175ZM4.943 13.248H2.542V6.169h2.401v7.079ZM3.742 5.193c-.81 0-1.327-.554-1.327-1.248 0-.709.537-1.248 1.358-1.248.821 0 1.327.539 1.342 1.248 0 .694-.521 1.248-1.358 1.248h-.015Zm9.506 8.055h-2.401V9.494c0-.968-.347-1.63-1.216-1.63-.664 0-1.059.438-1.232.86-.064.151-.08.362-.08.573v3.951H5.918s.03-6.429 0-7.079h2.401v1.003c.32-.493.891-1.193 2.165-1.193 1.58 0 2.764 1.032 2.764 3.252v4.017Z" />
    </svg>
  );
}

export function XIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.6 0H15L9.75 6.02 16 16h-4.9L7.26 10.02 2.9 16H.5l5.6-6.44L0 0h5.02l3.48 4.65L12.6 0Zm-.86 14.37h1.35L4.32 1.54H2.87l8.87 12.83Z" />
    </svg>
  );
}

export function SocialIcon({
  id,
  className = "w-4 h-4",
  monoHudward = true,
}: {
  id: SocialId;
  className?: string;
  monoHudward?: boolean;
}) {
  switch (id) {
    case "hudward":
      return monoHudward ? (
        <HudwardMonoIcon className={className} />
      ) : (
        <HudwardIcon className={className} />
      );
    case "youtube":
      return <YouTubeIcon className={className} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "x":
      return <XIcon className={className} />;
  }
}

export function BrandMark({ className = "w-8 h-8" }: IconProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg border-2 border-ink bg-ink-deep text-paper font-serif font-bold text-sm leading-none shadow-brutal-xs select-none ${className}`}
      aria-hidden="true"
    >
      pl<span className="text-signal">.</span>
    </span>
  );
}
