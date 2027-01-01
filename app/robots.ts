import { MetadataRoute } from "next";

/**
 * All crawlers may read public pages, including Googlebot, Bingbot and
 * OAI-SearchBot. AI training crawlers are neither singled out nor blocked: that
 * is a separate business decision. /nap is left crawlable so its noindex is seen.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin/" },
    sitemap: "https://www.plumr.ca/sitemap.xml",
  };
}
