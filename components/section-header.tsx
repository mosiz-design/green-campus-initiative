"use client";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({ title, subtitle, description, centered = true, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10 md:mb-14", centered && "text-center", className)}>
      {subtitle && (
        <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
          {subtitle}
        </span>
      )}
      <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
