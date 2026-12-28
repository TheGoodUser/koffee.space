import type { Metadata } from "next";
import Link from "next/link";
import { alsoBuiltItems, caseStudies, pragyaCard } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Websites, news publishing systems, and Android apps built by Siddharth Roy at Koffee Space.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <span className="manga-badge">CLIENT MISSIONS</span>
      <h1 className="mt-2">Work</h1>
      <p className="reading-col mt-3 text-lg text-[var(--manga-muted)]">
        Websites, news publishing systems, and Android apps built and maintained
        by me.
      </p>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {caseStudies.map((project, idx) => (
          <article
            key={project.slug}
            className="manga-panel flex flex-col justify-between p-6"
          >
            <div>
              <div className="mb-3 flex items-center justify-between border-b-2 border-[var(--manga-ink)] pb-2">
                <span className="font-mono text-xs font-bold">
                  CASE 0{idx + 1}
                </span>
                <span className="manga-badge">
                  {project.statusLabel || "COMPLETED"}
                </span>
              </div>
              <div className="mb-4 aspect-[16/10] overflow-hidden border-2 border-[var(--manga-ink)] bg-[var(--manga-newsprint)]">
                <img
                  src={
                    project.slug === "alpha-ground-news"
                      ? "/alpha-ground.jpg"
                      : project.slug === "cg-24-bastar"
                      ? "/cg24-bastar.jpg"
                      : "/vyoma-app.jpg"
                  }
                  alt={project.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 translate="no" className="notranslate text-3xl">
                {project.name}
              </h2>
              <p className="mt-2 text-base text-[var(--manga-muted)]">
                {project.shortLine}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--manga-ink)] pt-3">
              <Link href={`/work/${project.slug}`} className="link-secondary">
                Read the story →
              </Link>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="manga-btn !min-h-[38px] !px-3.5 !py-1.5 !text-sm"
                >
                  VISIT LIVE ↗
                </a>
              )}
            </div>
          </article>
        ))}

        {/* Pragya Today News */}
        <article className="manga-panel flex flex-col justify-between p-6">
          <div>
            <div className="mb-3 flex items-center justify-between border-b-2 border-[var(--manga-ink)] pb-2">
              <span className="font-mono text-xs font-bold">CASE 04</span>
              <span className="manga-badge">LIVE</span>
            </div>
            <div className="mb-4 aspect-[16/10] overflow-hidden border-2 border-[var(--manga-ink)] bg-[var(--manga-newsprint)]">
              <img
                src="/pragya-today.jpg"
                alt={pragyaCard.name}
                className="h-full w-full object-cover"
              />
            </div>
            <h2 translate="no" className="notranslate text-3xl">
              {pragyaCard.name}
            </h2>
            <p className="mt-2 text-base text-[var(--manga-muted)]">
              {pragyaCard.shortLine}
            </p>
          </div>
          <div className="mt-5 border-t-2 border-[var(--manga-ink)] pt-3 text-right">
            <a
              href={pragyaCard.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="manga-btn !min-h-[38px] !px-3.5 !py-1.5 !text-sm"
            >
              VISIT LIVE ↗
            </a>
          </div>
        </article>
      </section>

      <hr className="my-12 border-[var(--manga-ink)]" />

      <section className="space-y-6">
        <span className="manga-badge">SIDE QUESTS</span>
        <h2>Also built</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {alsoBuiltItems.map((item, idx) => (
            <div key={item.title} className="manga-panel flex flex-col justify-between p-5">
              <div>
                <span className="font-mono text-xs font-bold text-[var(--manga-red)]">
                  0{idx + 1} // PROJECT
                </span>
                <h3 className="mt-1 text-xl">{item.title}</h3>
                <p className="mt-2 text-sm text-[var(--manga-muted)]">
                  {item.description}
                </p>
              </div>
              <p className="mt-4 border-t-2 border-[var(--manga-ink)] pt-2 font-mono text-xs font-bold">
                {item.linkLabel}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
