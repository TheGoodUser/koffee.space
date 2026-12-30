"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getWhatsAppUrl, siteConfig } from "@/content/site";

const NEED_OPTIONS = [
  "Website",
  "Android app",
  "News publishing system",
  "Behind-the-scenes work",
  "Not sure",
];

const TIMELINE_OPTIONS = [
  "Within 2 weeks",
  "Within 1 month",
  "1 to 3 months",
  "No fixed date",
];

const SOURCE_OPTIONS = [
  "Google Search",
  "Instagram",
  "WhatsApp",
  "YouTube",
  "LinkedIn",
  "Friend / Referral",
];

export function ProjectBriefForm() {
  const router = useRouter();

  // Optional 3-question estimator state
  const [estNeed, setEstNeed] = useState("Small news website");
  const [estSize, setEstSize] = useState("Small");
  const [estSoon, setEstSoon] = useState("Within 1 month");

  const estimatorResult =
    estNeed === "Small news website" && estSize === "Small"
      ? "₹1,500 to ₹5,000"
      : "Let’s talk";

  // Form state
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [budgetAmount, setBudgetAmount] = useState(5000);
  const [budgetNotSure, setBudgetNotSure] = useState(false);
  const budget = budgetNotSure
    ? "Not sure yet"
    : budgetAmount >= 50000
    ? "₹50,000+"
    : `₹${budgetAmount.toLocaleString("en-IN")}`;
  const [timeline, setTimeline] = useState("No fixed date");
  const [source, setSource] = useState("");
  const [referrer, setReferrer] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function applyEstimator() {
    if (estNeed === "Small news website") {
      setNeeds(["Website", "News publishing system"]);
      if (estSize === "Small") {
        setBudgetNotSure(false);
        setBudgetAmount(2000);
      } else {
        setBudgetNotSure(true);
      }
    } else if (estNeed === "Android app") {
      setNeeds(["Android app"]);
      setBudgetNotSure(false);
      setBudgetAmount(5000);
    } else {
      setNeeds(["Not sure"]);
      setBudgetNotSure(true);
    }

    if (estSoon === "Within 2 weeks") setTimeline("Within 2 weeks");
    else if (estSoon === "Within 1 month") setTimeline("Within 1 month");
    else setTimeline("No fixed date");
  }

  function toggleNeed(option: string) {
    setNeeds((prev) =>
      prev.includes(option) ? prev.filter((x) => x !== option) : [...prev, option]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!contact.trim()) {
      setError("Please enter your email or WhatsApp number so I can reply.");
      return;
    }
    if (!details.trim()) {
      setError("Please tell me a few sentences about your project.");
      return;
    }

    setSubmitting(true);
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        setError("EmailJS keys are not configured in .env.local.");
        setSubmitting(false);
        return;
      }

      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: name.trim(),
            contact: contact.trim(),
            needs: needs.length ? needs.join(", ") : "Not specified",
            budget,
            timeline,
            source: source.trim() || "Not specified",
            referrer: referrer.trim() || "None",
            message: [
              `Name: ${name.trim()}`,
              `Contact: ${contact.trim()}`,
              `Needs: ${needs.length ? needs.join(", ") : "Not specified"}`,
              `Budget: ${budget}`,
              `Timeline: ${timeline}`,
              `Found via: ${source.trim() || "Not specified"}`,
              `Referrer: ${referrer.trim() || "None"}`,
              `Details:\n${details.trim()}`,
            ].join("\n\n"),
            to_email: "hello@koffee.space",
          },
        }),
      });

      if (!res.ok) {
        setError("Could not send right now. Please try again or WhatsApp me.");
        setSubmitting(false);
        return;
      }

      router.push("/thank-you");
    } catch {
      setError(
        "Could not send right now. Please check your connection or message me on WhatsApp."
      );
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-10">
      {/* Optional 3-question Project Estimator */}
      <section className="manga-panel p-6" aria-label="Quick project estimator">
        <h2 className="text-xl">Quick estimate</h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Answer three quick questions to see a rough starting point and pre-fill
          the form below.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="est-need" className="block text-sm font-medium">
              What do you need?
            </label>
            <select
              id="est-need"
              value={estNeed}
              onChange={(e) => setEstNeed(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3 py-2 text-base"
            >
              <option value="Small news website">Small news website</option>
              <option value="Business website">Business website</option>
              <option value="Android app">Android app</option>
              <option value="Custom system">Custom system</option>
            </select>
          </div>

          <div>
            <label htmlFor="est-size" className="block text-sm font-medium">
              How big?
            </label>
            <select
              id="est-size"
              value={estSize}
              onChange={(e) => setEstSize(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3 py-2 text-base"
            >
              <option value="Small">Small</option>
              <option value="Medium">Medium</option>
              <option value="Large">Large</option>
            </select>
          </div>

          <div>
            <label htmlFor="est-soon" className="block text-sm font-medium">
              How soon?
            </label>
            <select
              id="est-soon"
              value={estSoon}
              onChange={(e) => setEstSoon(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3 py-2 text-base"
            >
              <option value="Within 2 weeks">Within 2 weeks</option>
              <option value="Within 1 month">Within 1 month</option>
              <option value="No fixed date">No fixed date</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-paper)] pt-4">
          <p className="text-base">
            Starting point:{" "}
            <strong className="text-[var(--accent-green)]">
              {estimatorResult}
            </strong>
          </p>
          <button
            type="button"
            onClick={applyEstimator}
            className="min-h-[44px] rounded-lg border border-[var(--accent-green)] px-4 py-2 text-sm font-medium text-[var(--accent-green)] hover:bg-[var(--bg-paper)]"
          >
            Use this in the form
          </button>
        </div>
      </section>

      {/* Main Project Brief Form */}
      <form onSubmit={handleSubmit} noValidate className="manga-panel space-y-6 p-6 sm:p-8">
        {/* Honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="companyWebsite">Leave this blank</label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-[var(--accent-clay)] bg-[var(--bg-paper)] p-4 text-base text-[var(--text-ink)]"
          >
            {error}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              1. Your name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3 py-1.5 text-base"
            />
          </div>

          <div>
            <label htmlFor="contact" className="block text-sm font-medium">
              2. Email or WhatsApp number
            </label>
            <input
              id="contact"
              name="contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3 py-1.5 text-base"
            />
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-medium">3. What do you need?</legend>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {NEED_OPTIONS.map((option) => (
              <label
                key={option}
                className="flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3 py-1.5 text-sm"
              >
                <input
                  type="checkbox"
                  checked={needs.includes(option)}
                  onChange={() => toggleNeed(option)}
                  className="h-4 w-4 accent-[var(--accent-green)]"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="details" className="block text-sm font-medium">
            4. Tell me about it <span className="text-xs text-[var(--text-muted)]">(A few sentences is plenty.)</span>
          </label>
          <textarea
            id="details"
            name="details"
            rows={3}
            required
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3 py-2 text-base"
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="budget" className="block text-base font-medium">
                5. Rough budget in ₹
              </label>
              <span className="font-mono text-sm font-bold text-[var(--manga-red)]">
                {budget}
              </span>
            </div>
            <input
              id="budget"
              name="budget"
              type="range"
              min={1500}
              max={50000}
              step={500}
              disabled={budgetNotSure}
              value={budgetAmount}
              onChange={(e) => setBudgetAmount(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--manga-red)] disabled:opacity-40"
            />
            <div className="mt-1 flex justify-between text-xs text-[var(--manga-muted)]">
              <span>₹1,500</span>
              <span>₹25,000</span>
              <span>₹50,000+</span>
            </div>
            <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={budgetNotSure}
                onChange={(e) => setBudgetNotSure(e.target.checked)}
                className="h-4 w-4 accent-[var(--manga-red)]"
              />
              <span>Not sure yet</span>
            </label>
          </div>

          <div>
            <label htmlFor="timeline" className="block text-base font-medium">
              6. When do you need it?
            </label>
            <select
              id="timeline"
              name="timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3.5 py-2 text-base"
            >
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <fieldset>
            <legend className="text-base font-medium">
              7. How did you find me?
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {SOURCE_OPTIONS.map((label) => {
                const active = source === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSource(active ? "" : label)}
                    className={`inline-flex min-h-[42px] items-center rounded-lg border-2 border-[var(--manga-ink)] px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[var(--manga-yellow)] text-[var(--manga-ink)] shadow-[2px_2px_0_#111]"
                        : "bg-white text-[var(--manga-ink)] hover:bg-[var(--manga-newsprint)]"
                    }`}
                  >
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="referrer" className="block text-base font-medium">
              Who referred you? (optional)
            </label>
            <input
              id="referrer"
              name="referrer"
              type="text"
              value={referrer}
              onChange={(e) => setReferrer(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-lg border border-[var(--border-paper)] bg-[var(--bg-paper)] px-3.5 py-2 text-base"
            />
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full sm:w-auto disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send my project brief"}
          </button>

          <p className="text-sm text-[var(--text-muted)]">
            I never share your details. I use them only to reply to you.
          </p>

          <p className="text-sm text-[var(--text-muted)]">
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
        </div>
      </form>
    </div>
  );
}
