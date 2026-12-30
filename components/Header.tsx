"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, siteConfig } from "@/content/site";
import { OnlineIndicator } from "./OnlineIndicator";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-4 border-[var(--manga-ink)] bg-white">
      <div className="border-b-2 border-[var(--manga-ink)] bg-[var(--manga-yellow)] px-4 py-1.5 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <OnlineIndicator />
          <span className="font-mono uppercase tracking-wider text-[var(--manga-ink)]">
            Bhilai, Chhattisgarh · India
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          translate="no"
          className="notranslate flex items-center gap-2.5 no-underline"
        >
          <img
            src="/logo.png"
            alt="Koffee Space logo"
            className="h-10 w-10 shrink-0 object-contain"
          />
          <span className="relative top-[2px] font-[var(--font-manga)] text-2xl leading-none tracking-wide text-[var(--manga-ink)] sm:text-3xl">
            {siteConfig.brandName}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            if (item.isPrimary) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="manga-btn !min-h-[42px] !px-4 !py-1.5 !text-base"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`font-mono text-sm font-bold uppercase tracking-wide no-underline transition-colors ${
                  isActive
                    ? "text-[var(--manga-red)] underline decoration-2 underline-offset-4"
                    : "text-[var(--manga-ink)] hover:text-[var(--manga-red)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="manga-btn manga-btn-yellow !min-h-[42px] !px-3.5 !py-1.5 !text-base md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          Menu
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[var(--manga-paper)] p-6 transition-all duration-200 ease-out animate-[fadeIn_180ms_ease-out] md:hidden"
        >
          <div className="flex items-center justify-between border-b-2 border-[var(--manga-ink)] pb-4">
            <span
              translate="no"
              className="notranslate font-[var(--font-manga)] text-3xl text-[var(--manga-ink)]"
            >
              {siteConfig.brandName}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="manga-btn manga-btn-yellow !min-h-[42px] !px-3.5 !py-1.5 !text-base"
            >
              Close
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-3" aria-label="Mobile menu">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={
                  item.isPrimary
                    ? "manga-btn mt-2 w-full"
                    : "manga-panel flex min-h-[52px] items-center px-4 font-mono text-base font-bold uppercase no-underline"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
