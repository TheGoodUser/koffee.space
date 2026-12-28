import type { Metadata } from "next";
import Link from "next/link";
import { alsoBuiltItems, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "A note from Siddharth Roy, independent full-stack developer in Bhilai, Chhattisgarh, India.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <article className="card-paper p-6 sm:p-10">
        <h1>A note from Siddharth</h1>

        <div className="reading-col mt-6 space-y-4 text-lg leading-relaxed text-[var(--text-ink)]">
          <p>
            “I’m an independent developer in Bhilai, Chhattisgarh. I build the
            whole thing myself: the website, the app and the system behind them.
            That means one person to talk to, quick answers, and nobody passing
            your question along. I explain things in plain words, tell you the
            truth about time and cost, and stay with you after launch.”
          </p>
        </div>

        <div className="mt-8 border-t-2 border-[var(--manga-ink)] pt-6">
          <h2 className="text-2xl">How I work</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="border-2 border-[var(--manga-ink)] bg-[var(--manga-newsprint)] p-4">
              <span className="manga-badge">01</span>
              <h3 className="mt-2 text-lg">I answer quickly.</h3>
              <p className="mt-1 text-xs text-[var(--manga-muted)]">
                WhatsApp within 30 mins, form replies in 2–4 hours.
              </p>
            </div>
            <div className="border-2 border-[var(--manga-ink)] bg-[var(--manga-newsprint)] p-4">
              <span className="manga-badge">02</span>
              <h3 className="mt-2 text-lg">Plain words only.</h3>
              <p className="mt-1 text-xs text-[var(--manga-muted)]">
                No confusing tech jargon — clear time and cost upfront.
              </p>
            </div>
            <div className="border-2 border-[var(--manga-ink)] bg-[var(--manga-newsprint)] p-4">
              <span className="manga-badge">03</span>
              <h3 className="mt-2 text-lg">I stay after launch.</h3>
              <p className="mt-1 text-xs text-[var(--manga-muted)]">
                Available 7 days a week for updates, fixes, and support.
              </p>
            </div>
          </div>
        </div>

        <p
          translate="no"
          className="notranslate mt-8 font-[var(--font-serif)] text-2xl font-medium text-[var(--text-ink)]"
        >
          — {siteConfig.ownerName}
        </p>
      </article>

      <section className="mt-12 space-y-4">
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

      <div className="card-paper mt-12 p-6 sm:p-8">
        <h2>Have a project in mind?</h2>
        <p className="mt-2 text-base text-[var(--text-muted)]">
          A few sentences is plenty. I reply within 2 to 4 hours.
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
