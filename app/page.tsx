import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { AnimatedSection } from "@/components/animated-section";
import { Statistics } from "@/components/statistics";
import { ProgramCard } from "@/components/program-card";
import { EventCard } from "@/components/event-card";
import { NewsCard } from "@/components/news-card";
import { Testimonials } from "@/components/testimonials";
import { PartnerLogos } from "@/components/partner-logos";
import { Newsletter } from "@/components/newsletter";
import { CtaBanner } from "@/components/cta-banner";
import { programs, events, news } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const upcomingEvents = events.filter((e) => e.isUpcoming).slice(0, 3);
  const featuredPrograms = programs.slice(0, 4);
  const latestNews = news.slice(0, 3);

  return (
    <>
      <Hero
        title="Building Greener Campuses, One Student at a Time"
        subtitle={siteConfig.tagline}
        description={siteConfig.description}
        image="https://images.pexels.com/photos/35704910/pexels-photo-35704910.jpeg?auto=compress&cs=tinysrgb&w=1600"
        primaryCta={{ label: "Get Involved", href: "/volunteer/" }}
        secondaryCta={{ label: "Explore Programs", href: "/programs/" }}
        variant="home"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                <Leaf className="h-4 w-4" />
                Who We Are
              </div>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                A youth-led movement for sustainable campuses across Africa
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {siteConfig.description} By connecting students, institutions, and partners, we turn environmental
                awareness into everyday action and create a network of young leaders committed to ecological
                transformation.
              </p>
              <Button asChild className="mt-6 rounded-full">
                <Link href="/about/">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </AnimatedSection>
            <AnimatedSection delay={0.2} className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/7683887/pexels-photo-7683887.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="African university students walking and talking on campus"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden max-w-xs rounded-2xl bg-card p-5 shadow-xl md:block">
                <p className="font-heading text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Campus chapters transforming their communities</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Statistics />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Our Programs"
            subtitle="What We Do"
            description="From summits to tree planting, our programs equip students and institutions with the tools to lead environmental change."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPrograms.map((program, i) => (
              <ProgramCard key={program.id} program={program} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/programs/">View All Programs</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Upcoming Events"
            subtitle="Join Us"
            description="Conferences, clean-ups, trainings, and campaigns where you can take action and connect with fellow changemakers."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild className="rounded-full">
              <Link href="/events/">See All Events</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Campus Partners"
            subtitle="Collaboration"
            description="We are proud to work alongside universities, NGOs, and agencies committed to sustainability."
          />
          <PartnerLogos />
          <div className="mt-10 text-center">
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/partners/">Become a Partner</Link>
            </Button>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Latest News"
            subtitle="Updates"
            description="Stories, announcements, and highlights from the Green Campus Initiative network."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestNews.map((item, i) => (
              <NewsCard key={item.id} item={item} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/news/">Read More News</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Newsletter />
        </div>
      </section>

      <CtaBanner
        title="Ready to Make a Difference?"
        description="Whether you want to volunteer, partner, sponsor, or lead on your campus, there is a place for you in the Green Campus Initiative."
        primaryLabel="Volunteer"
        primaryHref="/volunteer/"
        secondaryLabel="Donate"
        secondaryHref="/donate/"
      />
    </>
  );
}
