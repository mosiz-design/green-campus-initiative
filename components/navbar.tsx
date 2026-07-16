"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Programs", href: "/programs/" },
  { label: "Events", href: "/events/" },
  { label: "News", href: "/news/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Partners", href: "/partners/" },
  { label: "Contact", href: "/contact/" },
  { label: "Volunteer", href: "/volunteer/" },
  { label: "Donate", href: "/donate/" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-primary transition-colors hover:opacity-90" aria-label={`${siteConfig.name} home`}>
          <div className="relative h-9 w-9 overflow-hidden rounded-full bg-primary/10 p-1">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              fill
              className="object-contain"
              sizes="36px"
              priority
            />
          </div>
          <span className="font-heading text-lg font-semibold tracking-tight">{siteConfig.acronym}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.slice(0, 8).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/80 hover:bg-muted hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button asChild size="sm" className="rounded-full">
            <Link href="/donate/">Donate</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "rounded-full"
              )}
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between py-4">
                  <Link href="/" className="flex items-center gap-2 text-primary" onClick={() => setOpen(false)} aria-label={`${siteConfig.name} home`}>
                    <div className="relative h-8 w-8 overflow-hidden rounded-full bg-primary/10 p-1">
                      <Image
                        src={siteConfig.logo}
                        alt={siteConfig.name}
                        fill
                        className="object-contain"
                        sizes="32px"
                        priority
                      />
                    </div>
                    <span className="font-heading text-lg font-semibold">{siteConfig.acronym}</span>
                  </Link>
                </div>
                <div className="flex flex-1 flex-col gap-1 py-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-md px-3 py-3 text-sm font-medium transition-colors",
                        pathname === link.href
                          ? "bg-primary/10 text-primary"
                          : "text-foreground/80 hover:bg-muted"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <Button asChild className="rounded-full" onClick={() => setOpen(false)}>
                  <Link href="/donate/">Donate Now</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
