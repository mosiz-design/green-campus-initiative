"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: "home" | "page";
  className?: string;
}

export function Hero({
  title,
  subtitle,
  description,
  image,
  primaryCta,
  secondaryCta,
  variant = "home",
  className,
}: HeroProps) {
  return (
    <section
      className={cn(
        "relative flex items-center justify-center overflow-hidden text-primary-foreground",
        variant === "home" ? "min-h-[80vh] py-24" : "min-h-[45vh] py-16",
        className
      )}
    >
      <Image
        src={image}
        alt={title}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60 dark:from-primary/90 dark:via-primary/70 dark:to-primary/50" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {subtitle && (
            <span className="mb-3 inline-block rounded-full bg-accent px-4 py-1 text-sm font-semibold text-accent-foreground">
              {subtitle}
            </span>
          )}
          <h1
            className={cn(
              "font-heading font-bold tracking-tight",
              variant === "home" ? "text-4xl md:text-6xl lg:text-7xl" : "text-3xl md:text-5xl"
            )}
          >
            {title}
            </h1>
          {description && (
            <p className={cn("mt-4 max-w-2xl text-lg/relaxed text-primary-foreground/90", variant === "home" && "md:text-xl")}>
              {description}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryCta && (
                <Button asChild size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href={primaryCta.href}>{primaryCta.label}</Link>
                </Button>
              )}
              {secondaryCta && (
                <Button asChild size="lg" variant="outline" className="rounded-full border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
