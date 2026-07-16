"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { SocialIcon } from "@/components/social-icon";

const footerLinks = {
  organization: [
    { label: "About", href: "/about/" },
    { label: "Programs", href: "/programs/" },
    { label: "Events", href: "/events/" },
    { label: "News", href: "/news/" },
  ],
  getInvolved: [
    { label: "Volunteer", href: "/volunteer/" },
    { label: "Donate", href: "/donate/" },
    { label: "Partners", href: "/partners/" },
    { label: "Contact", href: "/contact/" },
  ],
  resources: [
    { label: "Gallery", href: "/gallery/" },
    { label: "FAQ", href: "/about/#faq" },
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Terms of Service", href: "/terms/" },
  ],
};

type SocialEntry = { platform: Parameters<typeof SocialIcon>[0]["platform"]; href: string; label: string };

function getSocials(): SocialEntry[] {
  const list: SocialEntry[] = [];
  if (siteConfig.socials.facebook) list.push({ platform: "facebook", href: siteConfig.socials.facebook, label: "Facebook" });
  if (siteConfig.socials.instagram) list.push({ platform: "instagram", href: siteConfig.socials.instagram, label: "Instagram" });
  if (siteConfig.socials.linkedin) list.push({ platform: "linkedin", href: siteConfig.socials.linkedin, label: "LinkedIn" });
  if (siteConfig.socials.twitter) list.push({ platform: "twitter", href: siteConfig.socials.twitter, label: "Twitter" });
  if (siteConfig.socials.youtube) list.push({ platform: "youtube", href: siteConfig.socials.youtube, label: "YouTube" });
  if (siteConfig.email) list.push({ platform: "email", href: `mailto:${siteConfig.email}`, label: "Email" });
  return list;
}

export function Footer() {
  const socials = getSocials();

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-primary" aria-label={`${siteConfig.name} home`}>
              <div className="relative h-10 w-10 overflow-hidden rounded-full bg-primary/10 p-1">
                <Image
                  src={siteConfig.logo}
                  alt={siteConfig.name}
                  fill
                  className="object-contain"
                  sizes="40px"
                />
              </div>
              <span className="font-heading text-xl font-semibold">{siteConfig.acronym}</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.platform === "email" ? undefined : "_blank"}
                  rel={social.platform === "email" ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground/70 shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <SocialIcon platform={social.platform} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-heading font-semibold">Organization</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {footerLinks.organization.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading font-semibold">Get Involved</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {footerLinks.getInvolved.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                  {siteConfig.email}
                </a>
              </li>
              {siteConfig.phone && (
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-primary">
                    {siteConfig.phone}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
