"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    mermaid?: {
      initialize: (config: Record<string, unknown>) => void;
      run: () => Promise<void>;
    };
  }
}

export function MermaidRenderer() {
  useEffect(() => {
    const config = {
      startOnLoad: false,
      theme: "neutral",
      flowchart: { htmlLabels: false, useMaxWidth: true },
    };

    if (window.mermaid) {
      window.mermaid.initialize(config);
      window.mermaid.run();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";
    script.async = true;
    script.onload = () => {
      window.mermaid?.initialize(config);
      window.mermaid?.run();
    };
    document.body.appendChild(script);
  }, []);

  return null;
}
