"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NewsItem } from "@/lib/data";
import { formatDateShort } from "@/lib/format-date";

interface NewsCardProps {
  item: NewsItem;
  index?: number;
  featured?: boolean;
}

export function NewsCard({ item, index = 0, featured }: NewsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/news/${item.id}/`} className="block h-full">
        <Card className={`group h-full overflow-hidden border-border/60 bg-card transition-shadow hover:shadow-lg ${featured ? "md:grid md:grid-cols-2" : ""}`}>
          <div className={`relative overflow-hidden ${featured ? "h-56 md:h-full" : "h-48"}`}>
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
            />
          </div>
          <CardContent className={`flex flex-col p-6 ${featured ? "justify-center" : ""}`}>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="secondary" className="text-xs">
                {item.category}
              </Badge>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDateShort(item.date)}
              </span>
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
              {item.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p>
            {item.author && (
              <p className="mt-3 text-xs text-muted-foreground">By {item.author.name} · {item.author.role}</p>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
