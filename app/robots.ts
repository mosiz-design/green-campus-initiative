import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.endsWith("/") ? siteConfig.url : `${siteConfig.url}/`;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}sitemap.xml`,
  };
}
