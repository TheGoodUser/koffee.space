"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogPostMeta } from "@/lib/blogs";

export function BlogsListClient({ posts }: { posts: BlogPostMeta[] }) {
  const [query, setQuery] = useState("");

  const filtered = posts.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      (p.excerpt && p.excerpt.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-6 flex gap-2"
        role="search"
      >
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search blogs..."
          aria-label="Search blogs"
          className="min-h-[44px] flex-1 rounded-lg border-2 border-[var(--manga-ink)] bg-white px-3.5 py-2 text-base"
        />
        <button
          type="submit"
          className="manga-btn manga-btn-yellow !min-h-[44px] !px-4 !text-sm"
        >
          Search
        </button>
      </form>

      {filtered.length === 0 ? (
        <div className="manga-panel mt-8 p-6">
          <p className="text-base text-[var(--manga-muted)]">
            {posts.length === 0
              ? "No blog posts published yet."
              : "No matching blog posts found."}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          {filtered.map((post, idx) => {
            const cardTints = [
              "bg-white",
              "bg-[#FFFBEB]",
              "bg-[#F0FDF4]",
              "bg-[#EFF6FF]",
              "bg-[#FFF1F2]",
            ];
            const spanPattern = [
              "md:col-span-8",
              "md:col-span-4",
              "md:col-span-6",
              "md:col-span-6",
              "md:col-span-5",
              "md:col-span-7",
            ];
            return (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className={`manga-panel flex flex-col justify-between p-6 no-underline ${
                  spanPattern[idx % spanPattern.length]
                } ${cardTints[idx % cardTints.length]}`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/logo.png"
                      alt="Siddharth Roy"
                      className="h-6 w-6 rounded-full border border-[var(--manga-ink)] object-contain"
                    />
                    <span className="text-xs font-semibold text-[var(--manga-ink)]">
                      Siddharth Roy
                    </span>
                    <span className="text-xs text-[var(--manga-muted)]">
                      · {post.date || "31 Dec 26"}
                    </span>
                  </div>

                  <h2
                    className={`mt-3 font-sans font-extrabold leading-snug capitalize text-[var(--manga-ink)] ${
                      idx % 6 === 0 ? "text-2xl sm:text-3xl" : "text-xl"
                    }`}
                  >
                    {post.title}
                  </h2>

                  {post.excerpt && (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--manga-muted)]">
                      {post.excerpt}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-paper)] pt-3">
                  <span className="manga-badge">POST 0{idx + 1}</span>
                  <span className="font-mono text-xs font-bold text-[var(--manga-red)]">
                    READ →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
