import { ReactNode } from "react";
import { FadeIn } from "./FadeIn";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {badge && (
        <FadeIn delay={0}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            {badge}
          </span>
        </FadeIn>
      )}
      <FadeIn delay={0.05}>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.1}>
          <p
            className={cn(
              "mt-4 text-lg text-muted-foreground leading-relaxed",
              align === "center" && "max-w-2xl mx-auto"
            )}
          >
            {subtitle}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
