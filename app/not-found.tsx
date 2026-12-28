import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="card-paper p-6 sm:p-10">
        <h1>Page not found</h1>
        <p className="mt-3 text-lg text-[var(--text-muted)]">
          That page isn’t here. You can go back home or check one of the main
          sections below.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Go home
          </Link>
          <Link href="/work" className="link-secondary min-h-[44px] inline-flex items-center px-2">
            Work
          </Link>
          <Link href="/services" className="link-secondary min-h-[44px] inline-flex items-center px-2">
            Services
          </Link>
          <Link href="/pricing" className="link-secondary min-h-[44px] inline-flex items-center px-2">
            Pricing
          </Link>
          <Link href="/start" className="link-secondary min-h-[44px] inline-flex items-center px-2">
            Start a project
          </Link>
        </div>
      </div>
    </div>
  );
}
