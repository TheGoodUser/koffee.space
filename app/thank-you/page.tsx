import type { Metadata } from "next";
import Link from "next/link";
import { getWhatsAppUrl, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your project brief has been received by Koffee Space.",
};

export default function ThankYouPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <div className="card-paper p-6 sm:p-10">
        <h1>Thank you!</h1>
        <p className="reading-col mt-3 text-lg text-[var(--text-ink)]">
          Thank you! I’ve received your brief and will reply within 2 to 4 hours
          (11am to 10pm IST).
        </p>

        <div className="mt-8 border-t border-[var(--border-paper)] pt-6">
          <h2 className="text-xl">What happens next</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-base text-[var(--text-ink)]">
            <li>I read your brief.</li>
            <li>I reply with questions or a clear plan.</li>
            <li>We agree on timeline and price, and I start.</li>
          </ol>
        </div>

        <p className="mt-6 text-base text-[var(--text-muted)]">
          Prefer to talk? Call{" "}
          <a href={siteConfig.phoneHref} className="link-secondary">
            {siteConfig.phoneDisplay}
          </a>{" "}
          or{" "}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="link-secondary"
          >
            message me on WhatsApp
          </a>
          .
        </p>

        <div className="mt-8">
          <Link href="/" className="link-secondary">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
