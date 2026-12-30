import type { Metadata } from "next";
import { getAllBlogs } from "@/lib/blogs";
import { BlogsListClient } from "@/components/BlogsListClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blogs",
  description: "Notes and engineering articles by Siddharth Roy at Koffee Space.",
};

export default async function BlogsPage() {
  const posts = await getAllBlogs();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
      <span className="manga-badge">WRITINGS</span>
      <h1 className="mt-2">Blogs</h1>
      <p className="mt-2 text-base text-[var(--manga-muted)]">
        Practical notes on building websites, Android apps, and news systems.
      </p>

      <BlogsListClient posts={posts} />
    </div>
  );
}
