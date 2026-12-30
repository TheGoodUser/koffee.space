import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllBlogs, getBlogBySlug } from "@/lib/blogs";
import { MermaidRenderer } from "@/components/MermaidRenderer";
import { BlogActions } from "@/components/BlogActions";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getAllBlogs();
  if (posts.length === 0) {
    return [{ slug: "multi-tenant-news-cms" }];
  }
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: "Blog" };
  return {
    title: post.title,
    description: post.excerpt || post.title,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <div className="mb-6">
        <Link href="/blogs" className="font-mono text-xs font-bold underline">
          ← BACK TO BLOGS
        </Link>
      </div>

      <article className="manga-panel bg-white p-6 sm:p-10">
        <div className="mb-4 flex flex-wrap items-center gap-3 border-b-2 border-[var(--manga-ink)] pb-4">
          <span className="manga-badge">{post.date || "Dec 2026"}</span>
          <span className="font-mono text-xs font-bold text-[var(--manga-muted)]">
            By Siddharth Roy
          </span>
        </div>
        <div
          className="text-base text-[var(--manga-ink)]"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
        <BlogActions title={post.title} />
      </article>
      <MermaidRenderer />
    </div>
  );
}
