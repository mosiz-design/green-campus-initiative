import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { VolunteerForm } from "@/components/volunteer-form";
import { AnimatedSection } from "@/components/animated-section";
import { HeartHandshake, Leaf, Users, Award } from "lucide-react";

export const metadata = {
  title: "Volunteer",
  description: "Become a volunteer with Green Campus Initiative and join a network of youth environmental leaders.",
};

const benefits = [
  {
    icon: Leaf,
    title: "Make Real Impact",
    description: "Plant trees, lead clean-ups, and drive climate campaigns on your campus.",
  },
  {
    icon: Users,
    title: "Join a Community",
    description: "Connect with like-minded students and professionals across Africa.",
  },
  {
    icon: Award,
    title: "Develop Skills",
    description: "Gain training in leadership, project management, and sustainability advocacy.",
  },
  {
    icon: HeartHandshake,
    title: "Earn Recognition",
    description: "Receive certificates, awards, and recommendation letters for your contribution.",
  },
];

export default function VolunteerPage() {
  return (
    <>
      <Hero
        title="Volunteer With Us"
        description="Join thousands of young people creating greener campuses and a more sustainable Africa."
        image="https://images.pexels.com/photos/9324333/pexels-photo-9324333.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <SectionHeader
                title="Why Volunteer?"
                description="Becoming a GCI volunteer is your gateway to environmental leadership and community transformation."
                centered={false}
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={benefit.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                      <Icon className="mb-3 h-7 w-7 text-primary" />
                      <h3 className="font-heading font-semibold text-foreground">{benefit.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-lg md:p-8">
                <h3 className="font-heading text-2xl font-semibold text-foreground">Sign Up to Volunteer</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Complete the form below and we will connect you with a campus chapter or regional coordinator.
                </p>
                <div className="mt-6">
                  <VolunteerForm />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
