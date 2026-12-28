import Link from "next/link";
import { footerLinks, getWhatsAppUrl, responseTimes, siteConfig } from "@/content/site";
import { OnlineIndicator } from "./OnlineIndicator";

export function Footer() {
  return (
    <footer className="halftone-bg border-t-4 border-[var(--manga-ink)] pb-28 text-[var(--manga-ink)] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="manga-panel grid gap-8 p-6 sm:p-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Koffee Space logo"
                className="h-9 w-9 object-contain"
              />
              <p className="font-[var(--font-manga)] text-3xl tracking-wide text-[var(--manga-ink)]">
                {siteConfig.brandName}
              </p>
            </div>
            <p className="text-sm font-medium text-[var(--manga-muted)]">
              By {siteConfig.ownerName} · {siteConfig.location}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={siteConfig.phoneHref}
                className="manga-btn manga-btn-yellow !min-h-[42px] !px-4 !py-1.5 !text-sm"
              >
                Call: {siteConfig.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp !min-h-[42px] !px-4 !py-1.5 !text-sm"
              >
                WhatsApp
              </a>
            </div>
            <p className="text-xs font-medium text-[var(--manga-muted)]">
              {siteConfig.hoursLine}
            </p>
            <div className="pt-1">
              <OnlineIndicator />
            </div>
          </div>

          <div className="space-y-4 md:col-span-4">
            <span className="manga-badge">RESPONSE TIMES</span>
            <ul className="space-y-1.5 text-sm text-[var(--manga-ink)]">
              {responseTimes.map((item) => (
                <li key={item.channel}>
                  <strong>{item.channel}:</strong> {item.time}
                </li>
              ))}
            </ul>
            <p className="text-sm">
              Email:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-bold text-[var(--manga-red)] underline"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          <div className="space-y-4 md:col-span-3">
            <span className="manga-badge">QUICK LINKS</span>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-xs font-bold uppercase text-[var(--manga-ink)] underline decoration-[var(--manga-red)] underline-offset-4 hover:text-[var(--manga-red)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs font-bold text-[var(--manga-muted)]">
          <span>© 2026 KOFFEE SPACE · BUILT IN BHILAI, INDIA</span>
          <span>LAST UPDATED: {siteConfig.lastUpdated}</span>
        </div>
      </div>
    </footer>
  );
}
