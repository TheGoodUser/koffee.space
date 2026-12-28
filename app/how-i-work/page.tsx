import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How I work",
  description:
    "Plain-word terms for payment steps, ownership of finished work, support after launch, and scope changes.",
};

export default function HowIWorkPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <h1>How I work</h1>
      <p className="reading-col mt-3 text-lg text-[var(--manga-muted)]">
        Clear terms in plain words so you know what to expect before we begin.
      </p>

      <div className="mt-8 space-y-6">
        <section className="manga-panel p-6">
          <h2 className="text-2xl">Payment steps</h2>
          <p className="mt-2 text-base">
            Work starts with a small 30% advance, 40% when the core build is
            ready for your review, and the final 30% at launch.
          </p>
        </section>

        <section className="manga-panel p-6">
          <h2 className="text-2xl">Ownership of the finished work</h2>
          <p className="mt-2 text-base">
            Once paid in full, you own your website, app, domain, and content
            100%. I hand over all accounts and source code cleanly with a simple
            launch checklist.
          </p>
        </section>

        <section className="manga-panel p-6">
          <h2 className="text-2xl">Support after launch</h2>
          <p className="mt-2 text-base">
            I stay available after launch for bug fixes, updates, and questions.
            Ongoing backups, security checks, and updates are covered under the
            ₹299/month Care plan.
          </p>
        </section>

        <section className="manga-panel p-6">
          <h2 className="text-2xl">What happens if scope changes</h2>
          <p className="mt-2 text-base">
            If you need extra features mid-way, I’ll share the exact time and
            cost upfront before doing the extra work—no surprise bills.
          </p>
        </section>
      </div>

      <div className="mt-10">
        <Link href="/#contact" className="manga-btn">
          Start a project →
        </Link>
      </div>
    </div>
  );
}
