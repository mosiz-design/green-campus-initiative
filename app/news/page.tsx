import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { NewsCard } from "@/components/news-card";
import { news } from "@/lib/data";

export const metadata = {
  title: "News",
  description: "Latest news, stories, and announcements from Green Campus Initiative.",
};

export default function NewsPage() {
  return (
    <>
      <Hero
        title="News & Updates"
        description="Stories, announcements, and highlights from our network of green campuses."
        image="https://images.unsplash.com/photo-1461301214746-1e790926d323?auto=format&fit=crop&w=1600&q=80"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Latest from GCI"
            description="Stay informed about our programs, partnerships, and impact across Africa."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((item, i) => (
              <NewsCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
