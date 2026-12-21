import { cn } from "@/lib/utils";

export function Avatar({
  initials,
  gradient,
  size = "md",
  ring = true,
  className,
}: {
  initials: string;
  gradient: string;
  size?: "sm" | "md" | "lg";
  ring?: boolean;
  className?: string;
}) {
  const sizes = {
    sm: "h-8 w-8 text-[0.6rem]",
    md: "h-10 w-10 text-xs",
    lg: "h-14 w-14 text-base",
  };

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
        gradient,
        sizes[size],
        ring && "ring-2 ring-black",
        className,
      )}
      aria-hidden
    >
      <span className="absolute inset-0 rounded-full bg-black/10" />
      <span className="relative tracking-wide">{initials}</span>
    </span>
  );
}
