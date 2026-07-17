"use client";

import { motion } from "framer-motion";
import { timeline } from "@/lib/data";

export function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-ml-px" />
      <div className="space-y-12">
        {timeline.map((item, i) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className={`relative flex items-start md:items-center ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
          >
            <div className="hidden w-1/2 px-8 md:block md:text-right">
              {i % 2 === 0 && (
                <>
                  <h3 className="font-heading text-xl font-bold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.description}</p>
                </>
              )}
            </div>
            <div className="absolute left-4 top-1 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-primary ring-4 ring-background md:left-1/2" />
            <div className="w-full pl-10 md:w-1/2 md:pl-0 md:px-8">
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary md:hidden">
                {item.year}
              </span>
              <div className="md:hidden">
                <h3 className="mt-2 font-heading text-xl font-bold text-foreground">{item.title}</h3>
                <p className="mt-1 text-muted-foreground">{item.description}</p>
              </div>
              <div className="hidden md:block">
                <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
                  {item.year}
                </span>
                {i % 2 !== 0 && (
                  <>
                    <h3 className="font-heading text-xl font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-muted-foreground">{item.description}</p>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
