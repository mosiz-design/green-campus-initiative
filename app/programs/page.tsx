import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { ProgramCard } from "@/components/program-card";
import { CtaBanner } from "@/components/cta-banner";
import { programs } from "@/lib/data";

export const metadata = {
  title: "Programs",
  description:
    "Explore Green Campus Initiative programs from summits and climate campaigns to tree planting, recycling, and green leadership.",
};

export default function ProgramsPage() {
  return (
    <>
      <Hero
        title="Our Programs"
        description="Discover the initiatives that equip students and institutions to lead environmental change across Africa."
        image="https://images.pexels.com/photos/35704910/pexels-photo-35704910.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Programs That Drive Impact"
            description="Each program is designed to educate, activate, and sustain environmental action on campuses."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((program, i) => (
              <ProgramCard key={program.id} program={program} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want to Launch a Program on Your Campus?"
        description="Become a campus ambassador and bring GCI programs to your institution."
        primaryLabel="Become an Ambassador"
        primaryHref="/volunteer/"
        secondaryLabel="Partner With Us"
        secondaryHref="/partners/"
      />
    </>
  );
}
