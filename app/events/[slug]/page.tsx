import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Clock, CheckCircle2, Mic2, ListOrdered } from "lucide-react";
import { events } from "@/lib/data";
import { formatDate } from "@/lib/format-date";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { Countdown } from "@/components/countdown";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const event = events.find((e) => e.id === params.slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.title,
    description: event.description,
    openGraph: { images: [event.image] },
  };
}

export default function EventDetailPage({ params }: { params: { slug: string } }) {
  const event = events.find((e) => e.id === params.slug);
  if (!event) notFound();

  return (
    <article className="py-12 md:py-20">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <Link href="/events/" className="text-sm font-medium text-primary hover:underline">
          &larr; Back to Events
        </Link>

        <AnimatedSection className="mt-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-xl">
            <Image
              src={event.image}
              alt={event.title}
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>
        </AnimatedSection>

        <div className="mt-8 grid gap-12 lg:grid-cols-3">
          <AnimatedSection className="lg:col-span-2">
            <h1 className="font-heading text-3xl font-bold text-foreground md:text-4xl">{event.title}</h1>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-primary" />
                {formatDate(event.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                {event.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" />
                {event.isUpcoming ? "Upcoming" : "Past Event"}
              </span>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-foreground/90">{event.description}</p>

            {event.isUpcoming && <div className="mt-8"><Countdown targetDate={event.date} /></div>}

            {event.agenda && event.agenda.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-4 flex items-center gap-2 font-heading text-xl font-semibold">
                  <ListOrdered className="h-5 w-5 text-primary" /> Agenda
                </h2>
                <ul className="space-y-3">
                  {event.agenda.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground/90">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {event.speakers && event.speakers.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-4 flex items-center gap-2 font-heading text-xl font-semibold">
                  <Mic2 className="h-5 w-5 text-primary" /> Speakers
                </h2>
                <div className="flex flex-wrap gap-2">
                  {event.speakers.map((speaker) => (
                    <span key={speaker} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      {speaker}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </AnimatedSection>

          <AnimatedSection delay={0.15} className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="font-heading text-lg font-semibold">
                {event.isUpcoming ? "Register for this Event" : "Get Event Updates"}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {event.isUpcoming
                  ? "Secure your spot by reaching out to the GCI team."
                  : "Contact us for recaps, photos, and similar upcoming programs."}
              </p>
              <Button asChild className="mt-4 w-full rounded-full" size="lg">
                <Link href={event.registrationLink || "/contact/"}>
                  {event.isUpcoming ? "Register Now" : "Contact Us"}
                </Link>
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="font-heading text-lg font-semibold">Share</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    `${siteConfig.url}/events/${event.id}/`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Facebook
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(event.title)}&url=${encodeURIComponent(
                    `${siteConfig.url}/events/${event.id}/`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    `${siteConfig.url}/events/${event.id}/`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </article>
  );
}
