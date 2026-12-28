import type { Metadata } from "next";
import Link from "next/link";
import { servicesList } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, Android apps, news publishing systems, backend and cloud, system planning, and security and care.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14">
      <h1>Services</h1>
      <p className="reading-col mt-3 text-lg text-[var(--text-muted)]">
        Clear, dependable work from one developer. Every service is explained in
        plain words.
      </p>

      <div className="mt-10 space-y-8">
        {servicesList.map((service) => (
          <section
            key={service.id}
            id={service.id}
            className="card-paper p-6 sm:p-8"
          >
            <h2 className="text-2xl">{service.title}</h2>
            <p className="reading-col mt-2 text-base text-[var(--text-ink)]">
              {service.meaning}
            </p>

            <div className="mt-4">
              <h3 className="font-[var(--font-sans)] text-sm font-medium uppercase tracking-wide text-[var(--text-muted)]">
                What is included
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-[var(--text-ink)]">
                {service.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="mt-4 text-sm text-[var(--text-muted)]">
              <strong>Who it suits:</strong> {service.suits}
            </p>

            <div className="mt-5">
              <Link href="/start" className="btn-primary">
                Start a project
              </Link>
            </div>
          </section>
        ))}
      </div>

      <div className="card-paper mt-12 p-6 sm:p-8">
        <h2 className="text-xl">Not sure? Tell me your idea in plain words.</h2>
        <p className="mt-1 text-base text-[var(--text-muted)]">
          I’ll suggest the simplest way to get there.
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
