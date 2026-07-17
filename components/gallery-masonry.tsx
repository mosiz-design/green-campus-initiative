"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { galleryImages } from "@/lib/data";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(galleryImages.map((img) => img.category)))];

export function GalleryMasonry() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<null | number>(null);

  const filtered = active === "All" ? galleryImages : galleryImages.filter((img) => img.category === active);

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
        <AnimatePresence>
          {filtered.map((img, i) => (
            <motion.div
              key={img.src}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="group relative cursor-pointer overflow-hidden rounded-2xl break-inside-avoid"
              onClick={() => setSelected(i)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={400}
                className="w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="font-heading font-semibold text-white">{img.alt}</p>
                <p className="text-xs text-white/80">{img.category}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Dialog open={selected !== null} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-4xl border-none bg-transparent p-0">
          <DialogTitle className="sr-only">Gallery image</DialogTitle>
          {selected !== null && (
            <Image
              src={filtered[selected].src}
              alt={filtered[selected].alt}
              width={1200}
              height={800}
              className="w-full rounded-2xl object-cover"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
