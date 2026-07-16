"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { partners } from "@/lib/data";

export function PartnerLogos() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
      {partners.map((partner, i) => (
        <motion.div
          key={partner.name}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className="group relative flex h-16 w-40 items-center justify-center overflow-hidden rounded-xl bg-muted/50 p-3 grayscale transition-all hover:grayscale-0 hover:shadow-md"
        >
          <Image
            src={partner.logo}
            alt={partner.name}
            width={160}
            height={64}
            className="max-h-10 w-auto object-contain"
          />
          <span className="sr-only">{partner.name}</span>
        </motion.div>
      ))}
    </div>
  );
}
