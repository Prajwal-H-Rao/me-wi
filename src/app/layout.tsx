import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-serif/400.css";
import "@fontsource/ibm-plex-serif/600.css";
import "@fontsource/ibm-plex-serif/700.css";
import "@prajwalrao/me-wi/style.css";
import "./globals.css";
import type { RootLayoutProps } from "@portfolio-types/portfolio";

export const metadata: Metadata = {
  title: "Prajwal H Rao | Software Engineer",
  description:
    "Software engineer in Bengaluru building thoughtful interfaces, backend services, cloud tooling, and practical AI agents.",
  keywords: [
    "Prajwal H Rao",
    "Software Engineer",
    "React",
    "TypeScript",
    "Flutter",
    "Python",
    "AWS",
    "Agent Development",
  ],
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" data-theme="portfolio">
      <body>
        <Link className="skip-link" href="#main-content">
          Skip to content
        </Link>
        {children}
        <Analytics />
      </body>
    </html>
  );
}