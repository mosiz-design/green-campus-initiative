"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Program } from "@/lib/data";
import { formatDate } from "@/lib/format-date";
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
  const href = `/programs/${program.id}/`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Card className="group flex h-full flex-col overflow-hidden border-border/60 bg-card transition-shadow hover:shadow-lg">
        <Link href={href} className="relative block h-48 overflow-hidden">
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
        </Link>
        <CardContent className="flex flex-1 flex-col p-6">
          <h3 className="font-heading text-xl font-semibold text-foreground">
            <Link href={href} className="hover:text-primary focus:outline-none focus:underline">
              {program.title}
            </Link>
          </h3>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
            {program.date && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(program.date)}
              </span>
            )}
            {program.venue && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {program.venue}
              </span>
            )}
          </div>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {program.description}
          </p>
          <div className="mt-auto pt-5">
            <Button asChild variant="outline" className="w-full rounded-full">
              <Link href={href}>View Details</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
