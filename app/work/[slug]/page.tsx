import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, testimonials } from "@/content/site";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((c) => c.slug === slug);
  if (!project) return { title: "Work" };
  return {
    title: project.name,
    description: project.shortLine,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = caseStudies.find((c) => c.slug === slug);

  if (!project) {
    notFound();
  }

  const testimonial = project.testimonialId
    ? testimonials.find((t) => t.id === project.testimonialId)
    : undefined;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <div className="mb-6">
        <Link href="/work" className="link-secondary text-sm">
          ← Back to all work
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <h1 translate="no" className="notranslate">
          {project.name}
        </h1>
        {project.statusLabel && (
          <span className="rounded border border-[var(--accent-clay)] px-2.5 py-1 text-xs font-medium text-[var(--accent-clay)]">
            {project.statusLabel}
          </span>
        )}
      </div>

      <p className="mt-3 text-lg text-[var(--text-muted)]">{project.shortLine}</p>

      {project.liveUrl && (
        <div className="mt-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Visit live site ↗
          </a>
        </div>
      )}

      <div className="card-paper mt-8 p-3">
        <div className="flex aspect-[16/10] items-center justify-center rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] p-4 text-center text-sm text-[var(--text-muted)]">
          {project.screenshotPlaceholder}
        </div>
      </div>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="text-2xl">The problem</h2>
          <p className="mt-2 text-base text-[var(--text-ink)]">{project.problem}</p>
        </section>

        <section>
          <h2 className="text-2xl">What I built</h2>
          <p className="mt-2 text-base text-[var(--text-ink)]">{project.built}</p>
        </section>

        <section>
          <h2 className="text-2xl">The result</h2>
          <p className="mt-2 text-base text-[var(--text-ink)]">{project.result}</p>
        </section>

        {testimonial && (
          <section>
            <h2 className="text-2xl">What the client says</h2>
            <blockquote className="card-paper mt-3 p-6">
              <p
                translate="no"
                className="notranslate font-[var(--font-serif)] text-lg text-[var(--text-ink)]"
              >
                “{testimonial.quoteHinglish}”
              </p>
              <p className="mt-3 text-sm text-[var(--text-muted)]">
                <em>In English: {testimonial.quoteEnglish}</em>
              </p>
              <footer className="mt-4 border-t border-[var(--border-paper)] pt-3 text-sm text-[var(--text-ink)]">
                <strong>{testimonial.author}</strong>, {testimonial.role}
              </footer>
            </blockquote>
          </section>
        )}
      </div>

      <div className="mt-12 border-t border-[var(--border-paper)] pt-6 text-sm text-[var(--text-muted)]">
        <span translate="no" className="notranslate">
          Built with: {project.builtWith}
        </span>
      </div>

      <div className="card-paper mt-10 p-6">
        <h2 className="text-xl">Need something similar?</h2>
        <p className="mt-1 text-base text-[var(--text-muted)]">
          Tell me about your project in a few sentences.
        </p>
        <div className="mt-4">
          <Link href="/start" className="btn-primary">
            Start a project
          </Link>
        </div>
      </div>
    </div>
  );
}
