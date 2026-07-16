"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Event } from "@/lib/data";
import { formatDate } from "@/lib/format-date";
import Link from "next/link";

interface EventCardProps {
  event: Event;
  index?: number;
}

export function EventCard({ event, index = 0 }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Card className="group h-full overflow-hidden border-border/60 bg-card transition-shadow hover:shadow-lg">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute left-4 top-4">
            <Badge className={event.isUpcoming ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"}>
              {event.isUpcoming ? "Upcoming" : "Past"}
            </Badge>
          </div>
        </div>
        <CardContent className="flex h-[calc(100%-13rem)] flex-col p-6">
          <h3 className="font-heading text-xl font-semibold text-foreground">{event.title}</h3>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-primary" />
              {formatDate(event.date)}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-primary" />
              {event.location}
            </span>
          </div>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
          <div className="mt-5 flex items-center gap-3">
            {event.isUpcoming ? (
              <Button asChild size="sm" className="rounded-full">
                <Link href={`/events/${event.id}/`}>Register</Link>
              </Button>
            ) : (
              <Button asChild variant="outline" size="sm" className="rounded-full">
                <Link href={`/events/${event.id}/`}>View Recap</Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
