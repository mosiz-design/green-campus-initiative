import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { ContactForm } from "@/components/contact-form";
import { AnimatedSection } from "@/components/animated-section";
import { siteConfig } from "@/lib/site-config";
import { SocialIcon } from "@/components/social-icon";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Green Campus Initiative for partnerships, volunteering, sponsorships, and general inquiries.",
};

const socials = [
  { platform: "facebook" as const, href: siteConfig.socials.facebook, label: "Facebook" },
  { platform: "instagram" as const, href: siteConfig.socials.instagram, label: "Instagram" },
  { platform: "linkedin" as const, href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { platform: "email" as const, href: `mailto:${siteConfig.email}`, label: "Email" },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        description="Have a question, idea, or partnership proposal? We would love to hear from you."
        image="https://images.pexels.com/photos/17893014/pexels-photo-17893014.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <SectionHeader
                title="Send Us a Message"
                description="Fill out the form and our team will get back to you as soon as possible."
                centered={false}
              />
              <ContactForm />
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="space-y-6">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-heading text-xl font-semibold text-foreground">Contact Information</h3>
                  <ul className="mt-4 space-y-4 text-muted-foreground">
                    <li className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">{siteConfig.email}</a>
                    </li>
                    {siteConfig.phone && (
                      <li className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-primary" />
                        <a href={`tel:${siteConfig.phone}`} className="hover:text-primary">{siteConfig.phone}</a>
                      </li>
                    )}
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                      {siteConfig.address}
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-heading text-xl font-semibold text-foreground">Follow Us</h3>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target={social.platform === "email" ? undefined : "_blank"}
                        rel={social.platform === "email" ? undefined : "noopener noreferrer"}
                        aria-label={social.label}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        <SocialIcon platform={social.platform} className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
                  <iframe
                    title="Office location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.0!2d4.5270!3d7.5188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzEnMDcuNiJOIDTCsDMxJzM3LjIiRQ!5e0!3m2!1sen!2sng!4v1600000000000!5m2!1sen!2sng"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
