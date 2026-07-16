"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Program } from "@/lib/data";
import {
  Leaf,
  TreePine,
  Recycle,
  GraduationCap,
  Trophy,
  Building2,
  Globe2,
  HeartHandshake,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Leaf,
  TreePine,
  Recycle,
  GraduationCap,
  Trophy,
  Building2,
  Globe2,
  HeartHandshake,
  Lightbulb,
};

interface ProgramCardProps {
  program: Program;
  index?: number;
}

export function ProgramCard({ program, index = 0 }: ProgramCardProps) {
  const Icon = iconMap[program.icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Card className="group h-full overflow-hidden border-border/60 bg-card transition-shadow hover:shadow-lg">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={program.image}
            alt={program.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div
            className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md"
            style={{ backgroundColor: program.color }}
          >
            {Icon && <Icon className="h-5 w-5" />}
          </div>
        </div>
        <CardContent className="p-6">
          <h3 className="font-heading text-xl font-semibold text-foreground">{program.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{program.description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
