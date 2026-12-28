import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteConfig.domain}`),
  title: {
    default:
      "Koffee Space | Websites, Android Apps and News Publishing Systems by Siddharth Roy",
    template: "%s | Koffee Space",
  },
  description:
    "I build fast websites, Android apps, and news publishing systems for businesses and publishers across India and beyond. Start with a short project brief.",
  openGraph: {
    title:
      "Koffee Space | Websites, Android Apps and News Publishing Systems by Siddharth Roy",
    description:
      "I build fast websites, Android apps, and news publishing systems for businesses and publishers across India and beyond. Start with a short project brief.",
    url: `https://${siteConfig.domain}`,
    siteName: "Koffee Space",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Koffee Space — Websites, Android Apps and News Publishing Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Koffee Space | Websites, Android Apps and News Publishing Systems by Siddharth Roy",
    description:
      "I build fast websites, Android apps, and news publishing systems for businesses and publishers across India and beyond.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brandName,
    url: `https://${siteConfig.domain}`,
    email: siteConfig.email,
    telephone: "+91-6260585708",
    founder: {
      "@type": "Person",
      name: siteConfig.ownerName,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhilai",
      addressRegion: "Chhattisgarh",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "22:00",
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700&family=Bangers&family=IBM+Plex+Mono:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded bg-[var(--accent-crimson)] px-4 py-2 text-[var(--text-cream)]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
