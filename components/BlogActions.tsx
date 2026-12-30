"use client";

import { useState } from "react";

export function BlogActions({ title }: { title: string }) {
  const [liked, setLiked] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [nameOrEmail, setNameOrEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share failed; fall through
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatusMsg("Link copied to clipboard.");
      setTimeout(() => setStatusMsg(null), 2500);
    } catch {
      // Ignore
    }
  }

  async function handleLikeSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nameOrEmail.trim()) return;

    setSending(true);
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_BLOGS_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              liker_name: nameOrEmail.trim(),
              post_title: title,
              liked_at: new Date().toLocaleString("en-IN", {
                timeZone: "Asia/Kolkata",
                dateStyle: "medium",
                timeStyle: "short",
              }),
              post_url: window.location.href,
            },
          }),
        });
      }

      setLiked(true);
      setModalOpen(false);
      setNameOrEmail("");
      setShowHeartBurst(true);
      setTimeout(() => setShowHeartBurst(false), 1200);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="relative mt-8 border-t-2 border-[var(--manga-ink)] pt-6">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className={`manga-btn !min-h-[44px] !px-4 !py-1.5 !text-sm ${
            liked ? "manga-btn-yellow" : ""
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.2"
            className="mr-2"
            aria-hidden="true"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
          {liked ? "Liked!" : "Like it"}
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="manga-btn manga-btn-yellow !min-h-[44px] !px-4 !py-1.5 !text-sm"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            className="mr-2"
            aria-hidden="true"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
          </svg>
          Share
        </button>

        {statusMsg && (
          <span className="font-mono text-xs font-bold text-[var(--manga-muted)]">
            {statusMsg}
          </span>
        )}
      </div>

      {/* YouTube-style animated heart pop-up */}
      {showHeartBurst && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
        >
          <div className="animate-bounce rounded-full border-4 border-[var(--manga-ink)] bg-[var(--manga-red)] p-6 text-white shadow-[6px_6px_0_#111]">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </div>
        </div>
      )}

      {/* Floating Popover above Like it button */}
      {modalOpen && (
        <div
          role="dialog"
          aria-label="Like this post"
          className="manga-panel absolute bottom-full left-0 z-50 mb-3 w-72 bg-white p-4 sm:w-80"
        >
          <div className="flex items-center justify-between border-b-2 border-[var(--manga-ink)] pb-2">
            <h3 className="text-lg">Glad you liked it!</h3>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="font-mono text-xs font-bold"
            >
              Close
            </button>
          </div>
          <form onSubmit={handleLikeSubmit} className="mt-3 space-y-3">
            <div>
              <label
                htmlFor="liker-contact"
                className="block text-xs font-bold"
              >
                Your name or email
              </label>
              <input
                id="liker-contact"
                type="text"
                required
                value={nameOrEmail}
                onChange={(e) => setNameOrEmail(e.target.value)}
                placeholder="e.g. Rahul or rahul@example.com"
                className="mt-1 min-h-[40px] w-full rounded border-2 border-[var(--manga-ink)] px-2.5 py-1.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="manga-btn !min-h-[40px] w-full !text-sm"
            >
              {sending ? "Sending..." : "Send Like"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
