import { cn } from "@/lib/utils";

/**
 * Luxury Gold-Winged Dorsen Force Brand Lockup
 */
export function DorsenForceLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("flex flex-col items-center select-none", className)}>
      <div className="relative flex items-center justify-center">
        <div
          className="pointer-events-none absolute inset-0 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(245,200,82,0.28) 0%, rgba(139,61,255,0.2) 50%, transparent 72%)",
          }}
          aria-hidden
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dorsen-crest.jpg"
          alt="Dorsen Force Crest"
          width={144}
          height={144}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="relative h-24 w-24 object-contain mix-blend-lighten"
          draggable={false}
        />
      </div>
      <p className="text-gold-gradient font-display -mt-1 text-center text-[22px] font-bold uppercase leading-none tracking-[0.12em]">
        Dorsen Force
      </p>
      <p className="mt-1 text-center text-[9px] font-bold uppercase tracking-[0.26em] text-[#f5c852]/75">
        The Wealth Machine
      </p>
    </div>
  );
}
