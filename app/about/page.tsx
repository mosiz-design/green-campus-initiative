import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { AnimatedSection } from "@/components/animated-section";
import { Timeline } from "@/components/timeline";
import { Faq } from "@/components/faq";
import { coreValues, objectives, leaders, faqs } from "@/lib/data";
import Image from "next/image";
import { Target, Eye, Compass } from "lucide-react";

export const metadata = {
  title: "About",
  description:
    "Learn about the Green Campus Initiative vision, mission, core values, leadership, and history.",
};

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Green Campus Initiative"
        description="We are a youth-led environmental sustainability platform creating a network of environmentally conscious students, institutions, and young professionals across Africa."
        image="https://images.pexels.com/photos/35704910/pexels-photo-35704910.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <SectionHeader
                title="Who We Are"
                description="Green Campus Initiative (GCI) is a student-driven and youth-centered sustainability platform established to promote environmental consciousness, institutional sustainability, climate responsibility, and eco-development practices across tertiary institutions."
                centered={false}
              />
              <p className="mt-4 leading-relaxed text-muted-foreground">
                The initiative operates as an annual rotating sustainability platform hosted by institutions within and outside Nigeria. Our purpose is to build a network of environmentally conscious students, institutions, organizations, and young professionals committed to creating greener and more sustainable campuses.
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                {["Sustainability Advocacy", "Environmental Education", "Climate Awareness", "Green Campus Development", "Youth Environmental Leadership", "Institutional Collaboration", "Community Engagement"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="grid gap-6">
                <div className="rounded-2xl bg-primary p-8 text-primary-foreground shadow-lg">
                  <Eye className="mb-4 h-8 w-8 text-accent" />
                  <h3 className="font-heading text-2xl font-bold">Vision</h3>
                  <p className="mt-3 leading-relaxed">
                    To build a generation of environmentally responsible leaders and institutions committed to sustainable campus development and global ecological transformation.
                  </p>
                </div>
                <div className="rounded-2xl bg-secondary p-8 text-secondary-foreground shadow-lg">
                  <Target className="mb-4 h-8 w-8 text-white" />
                  <h3 className="font-heading text-2xl font-bold">Mission</h3>
                  <p className="mt-3 leading-relaxed">
                    To promote environmental sustainability, climate consciousness, and green innovation across tertiary institutions through education, advocacy, collaboration, research, and practical environmental action.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Core Values"
            description="The principles that guide every project, partnership, and decision we make."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((value, i) => (
              <AnimatedSection key={value} delay={i * 0.05}>
                <div className="flex h-full items-center justify-center rounded-2xl border border-border bg-card p-6 text-center font-heading font-semibold text-foreground shadow-sm transition-shadow hover:shadow-md">
                  {value}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Our Objectives"
            description="Clear goals that drive our programs and partnerships across the continent."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {objectives.map((objective, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Compass className="h-5 w-5" />
                  </div>
                  <p className="text-foreground/90">{objective}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Our History"
            description="A brief journey of how GCI has grown from a student idea into a continental movement."
          />
          <Timeline />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Leadership"
            description="Meet the dedicated team steering the Green Campus Initiative."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((leader, i) => (
              <AnimatedSection key={leader.id} delay={i * 0.1}>
                <div className="overflow-hidden rounded-2xl border border-border bg-card text-center shadow-sm transition-shadow hover:shadow-lg">
                  <div className="relative mx-auto mt-6 h-32 w-32 overflow-hidden rounded-full border-4 border-primary/10">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-semibold text-foreground">{leader.name}</h3>
                    <p className="text-sm font-medium text-primary">{leader.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{leader.bio}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <SectionHeader
            title="Frequently Asked Questions"
            description="Everything you need to know about getting involved with GCI."
          />
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
