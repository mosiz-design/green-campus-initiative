import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { DonateForm } from "@/components/donate-form";
import { AnimatedSection } from "@/components/animated-section";
import { TreePine, GraduationCap, Recycle, HeartHandshake } from "lucide-react";

export const metadata = {
  title: "Donate",
  description: "Support Green Campus Initiative with a donation that funds tree planting, education, and campus sustainability programs.",
};

const impacts = [
  {
    icon: TreePine,
    title: "Plant Trees",
    description: "Every donation helps us restore greenery and offset carbon on campuses.",
  },
  {
    icon: GraduationCap,
    title: "Train Youth",
    description: "Fund workshops and the Green Leadership Academy for future environmental champions.",
  },
  {
    icon: Recycle,
    title: "Set Up Recycling",
    description: "Support recycling infrastructure and waste-to-resource initiatives on campuses.",
  },
  {
    icon: HeartHandshake,
    title: "Strengthen Chapters",
    description: "Provide tools, materials, and grants for student-led campus projects.",
  },
];

export default function DonatePage() {
  return (
    <>
      <Hero
        title="Support Our Mission"
        description="Your donation fuels youth-led environmental action, green campuses, and climate education across Africa."
        image="https://images.pexels.com/photos/8543586/pexels-photo-8543586.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <SectionHeader
                title="Where Your Donation Goes"
                description="Every contribution is directed toward programs that create measurable environmental and educational impact."
                centered={false}
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {impacts.map((impact) => {
                  const Icon = impact.icon;
                  return (
                    <div key={impact.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                      <Icon className="mb-3 h-7 w-7 text-primary" />
                      <h3 className="font-heading font-semibold text-foreground">{impact.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{impact.description}</p>
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-lg md:p-8">
                <h3 className="font-heading text-2xl font-semibold text-foreground">Make a Donation</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Select an amount and complete your details. All contributions are processed securely.
                </p>
                <div className="mt-6">
                  <DonateForm />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
