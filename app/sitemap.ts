import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/site";
import { getAllBlogs } from "@/lib/blogs";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.koffee.space";

  const staticRoutes = [
    "",
    "/work",
    "/services",
    "/pricing",
    "/blogs",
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

  const blogs = await getAllBlogs();
  const blogRoutes = blogs.map((b) => ({
    url: `${baseUrl}/blogs/${b.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...workRoutes, ...blogRoutes];
}
