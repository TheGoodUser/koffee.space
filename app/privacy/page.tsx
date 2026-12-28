import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Koffee Space handles your contact details.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <h1>Privacy</h1>
      <div className="reading-col mt-6 space-y-4 text-base text-[var(--text-ink)]">
        <p>
          I never share your details. I use them only to reply to you about your
          project.
        </p>
        <p>
          This website does not use advertising trackers or cookie-consent
          popups. If you use the language switcher, your language choice is
          remembered only for your current browsing session.
        </p>
        <p>
          If you have any questions or want your submitted details deleted,
          email{" "}
          <a href={`mailto:${siteConfig.email}`} className="link-secondary">
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
