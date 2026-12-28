export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { caseStudies, siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${siteConfig.domain}`;

  const staticRoutes = [
    "",
    "/work",
    "/services",
    "/pricing",
    "/about",
    "/start",
    "/how-i-work",
    "/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const workRoutes = caseStudies.map((c) => ({
    url: `${baseUrl}/work/${c.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...workRoutes];
}
