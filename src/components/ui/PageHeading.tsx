import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col justify-between gap-5 xl:flex-row xl:items-end", className)}>
      <div className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2.5">
          <span className="h-px w-7 bg-gradient-to-r from-transparent to-cyan-400" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="font-display mt-2 text-[2rem] font-bold leading-[0.98] text-white sm:text-[2.6rem] lg:text-[3.2rem]">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-white/50 sm:text-[15px]">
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
          <p className="mt-1 text-[12px] leading-snug text-white/40 sm:text-[13px]">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}
