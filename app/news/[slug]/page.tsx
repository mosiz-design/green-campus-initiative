import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { news } from "@/lib/data";
import { formatDateShort } from "@/lib/format-date";
import { AnimatedSection } from "@/components/animated-section";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const item = news.find((n) => n.id === params.slug);
  if (!item) return { title: "Article Not Found" };
  return {
    title: item.title,
    description: item.excerpt,
    openGraph: { images: [item.image] },
  };
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const item = news.find((n) => n.id === params.slug);
  if (!item) notFound();

  const related = item.related
    ?.map((id) => news.find((n) => n.id === id))
    .filter((r): r is NonNullable<typeof r> => !!r);

  return (
    <article className="py-12 md:py-20">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <Link
          href="/news/"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to News
        </Link>

        <AnimatedSection className="mt-6">
          <Badge variant="secondary">{item.category}</Badge>
          <h1 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-5xl">
            {item.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDateShort(item.date)}
            </span>
            {item.author && (
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4" />
                {item.author.name} · {item.author.role}
              </span>
            )}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-xl">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-10">
          <div className="prose prose-slate dark:prose-invert max-w-none">
            {item.content.map((paragraph, i) => (
              <p key={i} className="mb-4 leading-relaxed text-foreground/90">
                {paragraph}
              </p>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="font-heading text-lg font-semibold">Share this article</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                `${siteConfig.url}/news/${item.id}/`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Facebook
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(item.title)}&url=${encodeURIComponent(
                `${siteConfig.url}/news/${item.id}/`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Twitter
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                `${siteConfig.url}/news/${item.id}/`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary hover:bg-primary hover:text-primary-foreground"
            >
              LinkedIn
            </a>
          </div>
        </AnimatedSection>

        {related && related.length > 0 && (
          <AnimatedSection className="mt-12">
            <h2 className="mb-6 font-heading text-2xl font-semibold">Related Articles</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/news/${r.id}/`}
                  className="group flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="96px"
                    />
                  </div>
                  <div>
                    <Badge variant="secondary" className="mb-1 text-xs">
                      {r.category}
                    </Badge>
                    <h3 className="font-heading text-base font-semibold group-hover:text-primary">
                      {r.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{r.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        )}
      </div>
    </article>
  );
}
