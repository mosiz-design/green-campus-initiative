import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { PartnerLogos } from "@/components/partner-logos";
import { AnimatedSection } from "@/components/animated-section";
import { CtaBanner } from "@/components/cta-banner";
import { Handshake, Building2, GraduationCap, Leaf } from "lucide-react";

export const metadata = {
  title: "Partners",
  description: "Partner with Green Campus Initiative to support youth-led sustainability across African campuses.",
};

const opportunities = [
  {
    icon: Building2,
    title: "Institutional Partners",
    description: "Universities and colleges host programs, provide venues, and integrate sustainability into campus life.",
  },
  {
    icon: Handshake,
    title: "Corporate Sponsors",
    description: "Businesses fund initiatives, provide resources, and demonstrate corporate social responsibility.",
  },
  {
    icon: GraduationCap,
    title: "Knowledge Partners",
    description: "NGOs, research bodies, and experts contribute training content, curriculum, and technical support.",
  },
  {
    icon: Leaf,
    title: "Community Allies",
    description: "Local organizations join clean-ups, tree planting, and advocacy campaigns to strengthen grassroots impact.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <Hero
        title="Our Partners"
        description="Collaboration is at the heart of everything we do. Join leading institutions and organizations committed to a greener Africa."
        image="https://images.pexels.com/photos/32213304/pexels-photo-32213304.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Trusted By"
            description="We are honored to work alongside universities, NGOs, and agencies driving sustainability."
          />
          <PartnerLogos />
        </div>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Partnership Opportunities"
            description="There are many ways to partner with GCI. Find the path that fits your organization."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {opportunities.map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={item.title} delay={i * 0.1}>
                  <div className="h-full rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-lg">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Become a Partner Today"
        description="Join a growing network of institutions and organizations building sustainable campuses across Africa."
        primaryLabel="Contact Us"
        primaryHref="/contact/"
        secondaryLabel="Learn More"
        secondaryHref="/about/"
      />
    </>
  );
}
