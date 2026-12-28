import type { Metadata } from "next";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Send a short project brief to Siddharth Roy at Koffee Space. Reply within 2 to 4 hours (11am to 10pm IST).",
};

export default function StartProjectPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <h1>Start a project</h1>
      <p className="reading-col mt-3 text-lg text-[var(--text-muted)]">
        Tell me what you need in plain words. I reply within 2 to 4 hours (11am
        to 10pm IST).
      </p>

      <div className="mt-8">
        <ProjectBriefForm />
      </div>
    </div>
  );
}
