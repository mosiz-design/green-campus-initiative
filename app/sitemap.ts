import { MetadataRoute } from "next";
import { programs, events, news } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.endsWith("/") ? siteConfig.url : `${siteConfig.url}/`;
  const routes = [
    "",
    "about",
    "programs",
    "events",
    "news",
    "gallery",
    "partners",
    "contact",
    "volunteer",
    "donate",
    "privacy",
    "terms",
  ];

  const staticPages = routes.map((route) => ({
    url: route === "" ? base : `${base}${route}/`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const programPages = programs.map((p) => ({
    url: `${base}programs/${p.id}/`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const eventPages = events.map((e) => ({
    url: `${base}events/${e.id}/`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const newsPages = news.map((n) => ({
    url: `${base}news/${n.id}/`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...programPages, ...eventPages, ...newsPages];
}
