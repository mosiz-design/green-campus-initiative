import { Hero } from "@/components/hero";

export const metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using the Green Campus Initiative website.",
};

export default function TermsPage() {
  return (
    <>
      <Hero
        title="Terms of Service"
        description="Terms and conditions for using the Green Campus Initiative website and services."
        image="https://images.pexels.com/photos/17893014/pexels-photo-17893014.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by these terms of service.
            </p>
            <h2>Use of Content</h2>
            <p>
              All content on this website is for informational purposes. You may not reproduce, distribute, or modify content without our permission.
            </p>
            <h2>Volunteer and Donation Conduct</h2>
            <p>
              Volunteers and donors agree to act responsibly and in accordance with local laws and GCI values.
            </p>
            <h2>Disclaimer</h2>
            <p>
              Information on this website is provided in good faith. We make no warranties about the completeness or accuracy of the content.
            </p>
            <h2>Changes to Terms</h2>
            <p>
              We may update these terms at any time. Continued use of the website constitutes acceptance of the updated terms.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
