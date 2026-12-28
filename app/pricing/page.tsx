import type { Metadata } from "next";
import Link from "next/link";
import { pricingRows, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "What it usually costs. Clear starting points in ₹ for websites, apps, and care plans.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <span className="manga-badge">TRANSPARENT RATES</span>
      <h1 className="mt-2">Simple Pricing (₹)</h1>
      <p className="reading-col mt-3 text-lg text-[var(--manga-muted)]">
        Every project is priced after your brief. Clear starting points — no
        hidden fees, no surprise bills.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pricingRows.map((row, idx) => (
          <div
            key={row.service}
            className={`manga-panel flex h-full flex-col justify-between p-6 ${
              idx === 0 ? "bg-[#FFFBEB]" : "bg-white"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase text-[var(--manga-muted)]">
                  0{idx + 1} // PLAN
                </span>
                {idx === 0 && (
                  <span className="border-2 border-[var(--manga-ink)] bg-[var(--manga-red)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                    BEST VALUE
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-2xl leading-tight">{row.service}</h2>

              <p className="mt-4 border-b-2 border-[var(--manga-ink)] pb-4 font-[var(--font-manga)] text-4xl tracking-wide text-[var(--manga-red)]">
                {row.startingAt}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[var(--manga-muted)]">
                {row.included}
              </p>
              <p className="mt-2 text-xs text-[var(--manga-muted)]">
                <strong>Depends on:</strong> {row.changesPrice}
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/#contact"
                className={`w-full text-center ${
                  idx === 0 ? "manga-btn" : "manga-btn manga-btn-yellow"
                } !min-h-[42px] !text-sm`}
              >
                Get a Quote →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="manga-panel mt-10 p-6 sm:p-8">
        <h2 className="text-2xl">Anything custom starts with a short meeting.</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={siteConfig.phoneHref} className="manga-btn manga-btn-yellow">
            Book a call
          </a>
          <Link href="/#contact" className="manga-btn">
            Start a project →
          </Link>
        </div>
      </div>
    </div>
  );
}
