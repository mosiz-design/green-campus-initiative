import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { EventCard } from "@/components/event-card";
import { Countdown } from "@/components/countdown";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnimatedSection } from "@/components/animated-section";
import { events } from "@/lib/data";
import { CalendarDays, MapPin, Mic2, ListOrdered } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format-date";
import Link from "next/link";

export const metadata = {
  title: "Events",
  description:
    "Upcoming and past Green Campus Initiative events including summits, campaigns, workshops, and clean-up exercises.",
};

export default function EventsPage() {
  const upcoming = events.filter((e) => e.isUpcoming).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const past = events.filter((e) => !e.isUpcoming);
  const nextEvent = upcoming[0];

  return (
    <>
      <Hero
        title="Events"
        description="Join us at summits, campaigns, workshops, and campus activities that turn awareness into action."
        image="https://images.pexels.com/photos/16629768/pexels-photo-16629768.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      {nextEvent && (
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader
              title="Next Big Event"
              subtitle="Featured"
              description={nextEvent.title}
            />
            <AnimatedSection>
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><CalendarDays className="h-4 w-4 text-primary" /> {formatDate(nextEvent.date)}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-primary" /> {nextEvent.location}</span>
                  </div>
                  <p className="text-foreground/90">{nextEvent.description}</p>
                  <Button asChild className="rounded-full">
                    <Link href={`/events/${nextEvent.id}/`}>Register for Event</Link>
                  </Button>
                </div>
                <div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Countdown</p>
                  <Countdown targetDate={nextEvent.date} />
                </div>
              </div>
            </AnimatedSection>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {nextEvent.agenda && (
                <AnimatedSection delay={0.1}>
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <div className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold text-foreground">
                      <ListOrdered className="h-5 w-5 text-primary" /> Agenda
                    </div>
                    <ol className="space-y-3">
                      {nextEvent.agenda.map((item, i) => (
                        <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  </div>
                </AnimatedSection>
              )}
              {nextEvent.speakers && (
                <AnimatedSection delay={0.2}>
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <div className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold text-foreground">
                      <Mic2 className="h-5 w-5 text-primary" /> Speakers
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {nextEvent.speakers.map((speaker, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-secondary" />
                          {speaker}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="All Events"
            description="Browse our upcoming and past events."
          />
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mb-8 grid w-full max-w-md grid-cols-2 rounded-full bg-muted p-1">
              <TabsTrigger value="upcoming" className="rounded-full">Upcoming</TabsTrigger>
              <TabsTrigger value="past" className="rounded-full">Past</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="past">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {past.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}
