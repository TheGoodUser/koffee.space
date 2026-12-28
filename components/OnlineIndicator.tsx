"use client";

import { useEffect, useState } from "react";

function isOnlineIST(): boolean {
  const now = new Date();
  const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  const istDate = new Date(istString);
  const hour = istDate.getHours();
  return hour >= 11 && hour < 22;
}

export function OnlineIndicator({ compact = false }: { compact?: boolean }) {
  const [online, setOnline] = useState<boolean | null>(null);

  useEffect(() => {
    setOnline(isOnlineIST());
    const interval = setInterval(() => {
      setOnline(isOnlineIST());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  if (online === null) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)]">
        <span className="h-2 w-2 rounded-full bg-[var(--border-paper)]" aria-hidden="true" />
        <span>11am to 10pm IST</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)]">
      <span
        className={`h-2 w-2 shrink-0 rounded-full ${
          online ? "bg-[var(--whatsapp-green)]" : "bg-[var(--text-muted)]"
        }`}
        aria-hidden="true"
      />
      <span>
        {online
          ? compact
            ? "Online now (11am–10pm IST)"
            : "Online now. WhatsApp replies within 30 minutes."
          : "Offline now. I reply from 11am IST."}
      </span>
    </span>
  );
}
