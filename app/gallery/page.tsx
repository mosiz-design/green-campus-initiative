import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { GalleryMasonry } from "@/components/gallery-masonry";

export const metadata = {
  title: "Gallery",
  description: "A visual journey through Green Campus Initiative activities, campaigns, and events.",
};

export default function GalleryPage() {
  return (
    <>
      <Hero
        title="Gallery"
        description="Moments from our campus activities, campaigns, tree plantings, clean-ups, and conferences."
        image="https://images.pexels.com/photos/36713460/pexels-photo-36713460.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Moments That Matter"
            description="Explore photos from our programs and events across the continent."
          />
          <GalleryMasonry />
        </div>
      </section>
    </>
  );
}
