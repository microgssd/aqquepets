import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";
import { HAS_SAMPLE_LISTINGS } from "@/lib/pets";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "aqquepets — Puppies, kittens & albino pythons", template: "%s · aqquepets" },
  description: SITE.tagline,
  // Keep the demo out of search engines while it shows sample listings.
  robots: HAS_SAMPLE_LISTINGS ? { index: false, follow: false } : undefined,
  openGraph: { siteName: "aqquepets", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
