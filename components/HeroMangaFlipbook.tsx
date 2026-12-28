"use client";

import { useEffect, useState } from "react";

const FRAMES = [
  "/a1.png",
  "/a2.png",
  "/a3.png",
  "/a4.png",
  "/a5.png",
  "/a6.png",
  "/a7.png",
];

export function HeroMangaFlipbook() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % FRAMES.length);
    }, 900);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative aspect-[16/10] overflow-hidden border-2 border-[var(--manga-ink)] bg-[var(--manga-newsprint)]">
      {FRAMES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt="Koffee Space manga developer illustration"
          className={`absolute inset-0 h-full w-full object-cover ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
