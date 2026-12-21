import { cn } from "@/lib/utils";

/**
 * Official Dorsen Force lockup.
 * The original vector file is served untouched from /brand/dorsen-force-logo.svg.
 */
export function DorsenForceLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/dorsen-force-logo.svg"
      alt="Dorsen Force — The Wealth Machine"
      width={682}
      height={722}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("block h-auto w-36 select-none", className)}
      draggable={false}
    />
  );
}
