"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { partners } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";

export function PartnerLogos() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {partners.map((partner, i) => (
        <motion.div
          key={partner.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
        >
          <Card className="group flex h-full flex-col items-center overflow-hidden border-border/60 bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-lg">
            <div className="relative flex h-24 w-full items-center justify-center p-2">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={96}
                className="max-h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <CardContent className="flex flex-1 flex-col items-center p-0 pt-4">
              <h3 className="font-heading text-base font-semibold text-foreground">{partner.name}</h3>
              {partner.description && (
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{partner.description}</p>
              )}
              {partner.website && (
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-primary hover:underline"
                  aria-label={`Visit ${partner.name} website`}
                >
                  Visit website <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
