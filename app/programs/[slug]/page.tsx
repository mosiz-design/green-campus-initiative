import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { programs } from "@/lib/data";
import { formatDate } from "@/lib/format-date";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeader } from "@/components/section-header";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const program = programs.find((p) => p.id === params.slug);
  if (!program) return { title: "Program Not Found" };
  return {
    title: program.title,
    description: program.description,
    openGraph: { images: [program.image] },
  };
}

export default function ProgramDetailPage({ params }: { params: { slug: string } }) {
  const program = programs.find((p) => p.id === params.slug);
  if (!program) notFound();

  return (
    <article className="py-12 md:py-20">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <Link href="/programs/" className="text-sm font-medium text-primary hover:underline">
          &larr; Back to Programs
        </Link>

        <AnimatedSection className="mt-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-xl">
            <Image
              src={program.image}
              alt={program.title}
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>
        </AnimatedSection>

        <div className="mt-8 grid gap-12 lg:grid-cols-3">
          <AnimatedSection className="lg:col-span-2">
            <h1 className="font-heading text-3xl font-bold text-foreground md:text-4xl">{program.title}</h1>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              {program.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary" />
                  {formatDate(program.date)}
                </span>
              )}
              {program.venue && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary" />
                  {program.venue}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" />
                {program.isUpcoming ? "Upcoming" : "Past Event"}
              </span>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-foreground/90">{program.description}</p>

            {program.recap && (
              <div className="mt-8 rounded-2xl border border-border bg-muted/30 p-6">
                <h2 className="font-heading text-xl font-semibold">Event Recap</h2>
                <p className="mt-2 text-muted-foreground">{program.recap}</p>
              </div>
            )}

            {program.agenda && program.agenda.length > 0 && (
              <div className="mt-8">
                <h2 className="font-heading text-xl font-semibold">Agenda Highlights</h2>
                <ul className="mt-4 space-y-3">
                  {program.agenda.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground/90">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {program.speakers && program.speakers.length > 0 && (
              <div className="mt-8">
                <h2 className="font-heading text-xl font-semibold">Featured Speakers</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {program.speakers.map((speaker) => (
                    <span key={speaker} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      {speaker}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {program.gallery && program.gallery.length > 0 && (
              <div className="mt-8">
                <SectionHeader title="Gallery" description="Moments from the program." />
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {program.gallery.map((src, i) => (
                    <div key={i} className="relative aspect-video overflow-hidden rounded-2xl">
                      <Image src={src} alt={`${program.title} gallery image ${i + 1}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </AnimatedSection>

          <AnimatedSection delay={0.15} className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="font-heading text-lg font-semibold">Register for this Program</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Secure your spot or learn more by reaching out to the GCI team.
              </p>
              <Button asChild className="mt-4 w-full rounded-full" size="lg">
                <Link href={program.registrationLink || "/contact/"}>
                  {program.isUpcoming ? "Register Now" : "Get Involved"}
                </Link>
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="font-heading text-lg font-semibold">Share</h2>
              <div className="mt-3 flex gap-2">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    `${siteConfig.url}/programs/${program.id}/`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Facebook
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(program.title)}&url=${encodeURIComponent(
                    `${siteConfig.url}/programs/${program.id}/`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    `${siteConfig.url}/programs/${program.id}/`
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
