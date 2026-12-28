import Link from "next/link";
import { getWhatsAppUrl } from "@/content/site";

export function MobileBottomBar() {
  return (
    <div className="mobile-bottom-bar fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-paper)] bg-[var(--bg-raised)] px-4 py-2.5 md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <Link href="/start" className="btn-primary w-full text-base">
          Start a project
        </Link>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp w-full text-base"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
