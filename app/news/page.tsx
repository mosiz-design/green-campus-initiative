import { Hero } from "@/components/hero";
import { SectionHeader } from "@/components/section-header";
import { NewsList } from "@/components/news-list";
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
        image="https://images.pexels.com/photos/17893014/pexels-photo-17893014.jpeg?auto=compress&cs=tinysrgb&w=1600"
        variant="page"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            title="Latest from GCI"
            description="Stay informed about our programs, partnerships, and impact across Africa."
          />
          <NewsList items={news} pageSize={6} />
        </div>
      </section>
    </>
  );
}
