import Link from "next/link";
import {
  alsoBuiltItems,
  caseStudies,
  getWhatsAppUrl,
  pragyaCard,
  pricingRows,
  siteConfig,
  testimonials,
  whatIBuild,
} from "@/content/site";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";
import { HeroMangaFlipbook } from "@/components/HeroMangaFlipbook";

export default function HomePage() {
  return (
    <div>
      {/* HERO PANEL */}
      <section className="halftone-bg border-b-4 border-[var(--manga-ink)] py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-12 md:items-center">
          <div className="manga-panel p-6 sm:p-8 md:col-span-7">
            <span className="manga-badge">EPISODE 01 · KOFFEE SPACE</span>
            <h1 className="mt-4 text-4xl leading-none sm:text-6xl">
              WEBSITES &amp; APPS THAT{" "}
              <span className="bg-[var(--manga-yellow)] px-2">WORK</span>{" "}
              AND KEEP WORKING!
            </h1>
            <p className="mt-4 text-base font-medium text-[var(--manga-muted)] sm:text-lg">
              News portals, Android apps, and the complete backend behind them
              — built by Siddharth Roy in Bhilai, Chhattisgarh. One developer
              from start to launch, with real support long after.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#contact" className="manga-btn">
                Start a Project →
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                WhatsApp
              </a>
              <a
                href={siteConfig.phoneHref}
                translate="no"
                className="notranslate manga-btn manga-btn-yellow"
              >
                Call {siteConfig.phoneDisplay}
              </a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t-2 border-[var(--manga-ink)] pt-4 text-center">
              <div>
                <p className="font-[var(--font-manga)] text-2xl sm:text-3xl">
                  26,613+
                </p>
                <p className="text-xs font-semibold uppercase">Story Views</p>
              </div>
              <div className="border-x-2 border-[var(--manga-ink)] px-2">
                <p className="font-[var(--font-manga)] text-2xl sm:text-3xl">
                  545+
                </p>
                <p className="text-xs font-semibold uppercase">
                  Stories Published
                </p>
              </div>
              <div>
                <p className="font-[var(--font-manga)] text-2xl sm:text-3xl">
                  11AM–10PM
                </p>
                <p className="text-xs font-semibold uppercase">IST Support</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="manga-panel p-4">
              <div className="mb-2 flex items-center justify-between border-b-2 border-[var(--manga-ink)] pb-2">
                <span className="font-mono text-xs font-bold uppercase">
                  PANEL 01 // HERO ART
                </span>
                <span className="manga-badge">LIVE</span>
              </div>
              <HeroMangaFlipbook />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PANEL */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ScrollReveal>
          <span className="manga-badge">CHAPTER 01 · CAPABILITIES</span>
          <h2 className="mt-2 text-4xl sm:text-5xl">WHAT I BUILD</h2>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whatIBuild.map((item, idx) => {
            const colors = [
              "bg-[#FFE4E6] border-[#E11D48]",
              "bg-[#DCFCE7] border-[#16A34A]",
              "bg-[#FEF3C7] border-[#D97706]",
              "bg-[#E0E7FF] border-[#4F46E5]",
              "bg-[#FCE7F3] border-[#DB2777]",
              "bg-[#CCFBF1] border-[#0D9488]",
            ];
            return (
              <ScrollReveal key={item.title} delayMs={idx * 60}>
                <div className="manga-panel flex h-full flex-col justify-between p-5">
                  <div>
                    <div
                      className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[var(--manga-ink)] ${colors[idx % colors.length]}`}
                      aria-hidden="true"
                    >
                      {idx === 0 && (
                        <img src="/icons/websites.gif" alt="" className="h-8 w-8 rounded-lg object-contain mix-blend-multiply" />
                      )}
                      {idx === 1 && (
                        <img src="/icons/android-apps.gif" alt="" className="h-8 w-8 rounded-lg object-contain mix-blend-multiply" />
                      )}
                      {idx === 2 && (
                        <img src="/icons/news-publishing.gif" alt="" className="h-8 w-8 rounded-lg object-contain mix-blend-multiply" />
                      )}
                      {idx === 3 && (
                        <img src="/icons/behind-the-scenes.gif" alt="" className="h-8 w-8 rounded-lg object-contain mix-blend-multiply" />
                      )}
                      {idx === 4 && (
                        <img src="/icons/system-planning.gif" alt="" className="h-8 w-8 rounded-lg object-contain mix-blend-multiply" />
                      )}
                      {idx === 5 && (
                        <img src="/icons/security-care.gif" alt="" className="h-8 w-8 rounded-lg object-contain mix-blend-multiply" />
                      )}
                    </div>
                    <h3 className="text-2xl">{item.title}</h3>
                    <p className="mt-2 text-sm text-[var(--manga-muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* EVERY CLIENT TASK & WORK */}
      <section
        id="work"
        className="halftone-bg border-y-4 border-[var(--manga-ink)] py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal>
            <span className="manga-badge">CHAPTER 02 · CLIENT MISSIONS</span>
            <h2 className="mt-2 text-4xl sm:text-5xl">
              ALL CLIENT WORK &amp; PROJECTS
            </h2>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {caseStudies.map((project, idx) => (
              <ScrollReveal key={project.slug} delayMs={idx * 80}>
                <article className="manga-panel flex h-full flex-col justify-between p-5">
                  <div>
                    <div className="mb-3 flex items-center justify-between border-b-2 border-[var(--manga-ink)] pb-2">
                      <span className="font-mono text-xs font-bold">
                        CASE 0{idx + 1}
                      </span>
                      <span className="manga-badge">
                        {project.statusLabel || "COMPLETED"}
                      </span>
                    </div>
                    <h3 translate="no" className="notranslate text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--manga-muted)]">
                      {project.shortLine}
                    </p>
                    <p className="mt-2 text-sm font-medium">{project.built}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--manga-ink)] pt-3">
                    <span
                      translate="no"
                      className="notranslate font-mono text-xs font-bold"
                    >
                      {project.builtWith}
                    </span>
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
              </ScrollReveal>
            ))}

            {/* Pragya Today News */}
            <ScrollReveal delayMs={240}>
              <article className="manga-panel flex h-full flex-col justify-between p-5">
                <div>
                  <div className="mb-3 flex items-center justify-between border-b-2 border-[var(--manga-ink)] pb-2">
                    <span className="font-mono text-xs font-bold">CASE 04</span>
                    <span className="manga-badge">LIVE</span>
                  </div>
                  <h3 translate="no" className="notranslate text-3xl">
                    {pragyaCard.name}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--manga-muted)]">
                    {pragyaCard.shortLine}
                  </p>
                </div>
                <div className="mt-4 border-t-2 border-[var(--manga-ink)] pt-3 text-right">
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
            </ScrollReveal>
          </div>

          {/* Also Built — Every other client & open-source task */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {alsoBuiltItems.map((item, idx) => (
              <ScrollReveal key={item.title} delayMs={idx * 60}>
                <div className="manga-panel h-full p-4">
                  <span className="font-mono text-[11px] font-bold text-[var(--manga-red)]">
                    SIDE QUEST 0{idx + 1}
                  </span>
                  <h3 className="mt-1 text-xl">{item.title}</h3>
                  <p className="mt-1 text-xs text-[var(--manga-muted)]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SPEECH BUBBLE REVIEWS */}
      <section id="reviews" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ScrollReveal>
          <span className="manga-badge">CHAPTER 03 · CLIENT VOICES</span>
          <h2 className="mt-2 text-4xl sm:text-5xl">WHAT CLIENTS SAY</h2>
        </ScrollReveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, idx) => (
            <ScrollReveal key={t.id} delayMs={idx * 100}>
              <blockquote className="manga-panel flex h-full flex-col justify-between rounded-3xl p-6">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.author}
                      className="h-14 w-14 rounded-full border-2 border-[var(--manga-ink)] object-cover"
                    />
                    <div>
                      <p className="font-bold text-[var(--manga-ink)]">
                        {t.author}
                      </p>
                      <p className="text-xs text-[var(--manga-muted)]">
                        {t.role}
                      </p>
                      <span className="mt-1 inline-block rounded-full bg-[#DCFCE7] px-2 py-0.5 font-mono text-[10px] font-bold text-[#166534]">
                        ✓ VERIFIED CLIENT
                      </span>
                    </div>
                  </div>
                  <p
                    translate="no"
                    className="notranslate whitespace-pre-line text-sm leading-relaxed text-[var(--manga-ink)]"
                  >
                    “{t.quoteHinglish}”
                  </p>
                  <p className="mt-3 text-xs text-[var(--manga-muted)]">
                    <em>In English: {t.quoteEnglish}</em>
                  </p>
                </div>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* PRICING — Consistent Manga Panel Style */}
      <section
        id="pricing"
        className="border-t-4 border-[var(--manga-ink)] bg-[var(--manga-paper)] py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal>
            <span className="manga-badge">CHAPTER 04 · TRANSPARENT RATES</span>
            <h2 className="mt-2 text-4xl sm:text-5xl">
              SIMPLE PRICING (₹)
            </h2>
            <p className="mt-2 text-sm text-[var(--manga-muted)]">
              Clear starting prices — no hidden fees, no surprise bills.
            </p>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pricingRows.map((row, idx) => (
              <ScrollReveal key={row.service} delayMs={idx * 70}>
                <div
                  className={`flex h-full flex-col justify-between rounded-xl border-2 border-[var(--manga-ink)] p-6 transition-transform duration-150 hover:-translate-y-1 ${
                    idx === 0 ? "bg-[#FFFBEB]" : "bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--manga-muted)]">
                        {idx === 0 ? "Most Popular" : `Plan 0${idx + 1}`}
                      </span>
                    </div>

                    <h3 className="mt-2 font-sans text-lg font-bold text-[var(--manga-ink)]">
                      {row.service}
                    </h3>

                    <p className="mt-3 font-sans text-2xl font-extrabold text-[var(--manga-ink)]">
                      {row.startingAt}
                    </p>

                    <p className="mt-3 border-t border-[var(--border-paper)] pt-3 text-sm leading-relaxed text-[var(--manga-muted)]">
                      {row.included}
                    </p>
                  </div>

                  <div className="mt-6">
                    <a
                      href="#contact"
                      className={`inline-flex min-h-[42px] w-full items-center justify-center rounded-lg border-2 border-[var(--manga-ink)] px-4 text-sm font-bold no-underline transition-colors ${
                        idx === 0
                          ? "bg-[var(--manga-red)] text-white hover:opacity-90"
                          : "bg-[var(--manga-newsprint)] text-[var(--manga-ink)] hover:bg-[var(--manga-yellow)]"
                      }`}
                    >
                      Get a Quote →
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT US (SPA Section) */}
      <section
        id="contact"
        className="halftone-bg border-t-4 border-[var(--manga-ink)] py-14"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ScrollReveal>
            <span className="manga-badge">FINAL CHAPTER · CONTACT US</span>
            <h2 className="mt-2 text-4xl sm:text-5xl">START A PROJECT</h2>
            <p className="mt-2 text-base font-medium text-[var(--manga-muted)]">
              Send your brief below — I reply within 2 to 4 hours (11am to 10pm
              IST).
            </p>
          </ScrollReveal>

          <div className="mt-8">
            <ProjectBriefForm />
          </div>
        </div>
      </section>
    </div>
  );
}
