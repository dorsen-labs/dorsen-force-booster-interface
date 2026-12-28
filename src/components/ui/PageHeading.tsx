import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
  hero = false,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  actions?: ReactNode;
  hero?: boolean;
  className?: string;
}) {
  if (hero) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-[28px] border border-[#f5c852]/25 bg-[#080711] px-5 py-7 sm:px-8 sm:py-9",
          className,
        )}
      >
        {/* Hero Trophy Artwork */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-right bg-no-repeat opacity-90 sm:bg-[center_right_-20px] lg:bg-[right_10%_center]"
          style={{ backgroundImage: "url('/images/hero-trophy.jpg')" }}
          aria-hidden
        />
        {/* Left/bottom readability scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,7,17,0.96) 0%, rgba(8,7,17,0.82) 38%, rgba(8,7,17,0.28) 72%, rgba(8,7,17,0.45) 100%), linear-gradient(180deg, rgba(8,7,17,0.25) 0%, rgba(8,7,17,0) 45%, rgba(8,7,17,0.85) 100%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -top-24 right-24 h-64 w-64 rounded-full blur-3xl"
          style={{ background: "rgba(245,195,66,0.16)" }}
          aria-hidden
        />

        <div className="relative flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2.5">
              <span
                className="h-px w-7 bg-gradient-to-r from-transparent to-[#00d5a0]"
                aria-hidden
              />
              {eyebrow}
            </p>
            <h1 className="font-display mt-2 text-[2.3rem] font-bold leading-[0.98] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)] sm:text-[3rem] lg:text-[3.5rem]">
              {title}
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
              {description}
            </p>
          </div>
          {actions && (
            <div className="relative flex shrink-0 flex-wrap items-center gap-2.5">
              {actions}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col justify-between gap-5 xl:flex-row xl:items-end", className)}>
      <div className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2.5">
          <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#f5c852]" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="font-display mt-2 text-[2rem] font-bold leading-[0.98] text-white sm:text-[2.6rem] lg:text-[3.2rem]">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-white/60 sm:text-[15px]">
          {description}
        </p>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
  className,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3", className)}>
      <div className="min-w-0">
        <h2 className="font-display text-xl font-bold leading-tight text-white sm:text-2xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-[12px] leading-snug text-white/50 sm:text-[13px]">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}
