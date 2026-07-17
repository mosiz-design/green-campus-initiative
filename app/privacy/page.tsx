import { Hero } from "@/components/hero";

export const metadata = {
  title: "Privacy Policy",
  description: "Green Campus Initiative privacy policy and data handling practices.",
};

export default function PrivacyPage() {
  return (
    <>
      <Hero
        title="Privacy Policy"
        description="How Green Campus Initiative collects, uses, and protects your information."
        image="https://images.pexels.com/photos/17893014/pexels-photo-17893014.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <h2>Information We Collect</h2>
            <p>
              We collect information you provide when you contact us, volunteer, donate, or subscribe to our newsletter. This may include your name, email address, phone number, and institution.
            </p>
            <h2>How We Use Your Information</h2>
            <p>
              We use your information to respond to inquiries, coordinate programs, process donations, send updates, and improve our services.
            </p>
            <h2>Data Protection</h2>
            <p>
              We take reasonable measures to protect your information from unauthorized access, disclosure, or loss. We do not sell your personal information.
            </p>
            <h2>Third-Party Services</h2>
            <p>
              We may use trusted third-party services for payment processing, email delivery, and analytics. These services are bound by their own privacy policies.
            </p>
            <h2>Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal information by contacting us.
            </p>
            <h2>Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. Please review it periodically for changes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
