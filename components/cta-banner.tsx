"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";

interface CtaBannerProps {
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaBannerProps) {
  return (
    <section className="bg-accent py-16 text-accent-foreground md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection centered className="text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
          {description && <p className="mx-auto mt-4 max-w-2xl text-accent-foreground/80 md:text-lg">{description}</p>}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href={primaryHref}>{primaryLabel}</Link>
            </Button>
            {secondaryLabel && secondaryHref && (
              <Button asChild size="lg" variant="outline" className="rounded-full border-accent-foreground/30 bg-transparent text-accent-foreground hover:bg-accent-foreground/10">
                <Link href={secondaryHref}>{secondaryLabel}</Link>
              </Button>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
