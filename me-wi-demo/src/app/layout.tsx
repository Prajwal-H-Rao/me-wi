import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans";
import "@fontsource/ibm-plex-serif";
import "@fontsource/ibm-plex-mono";
import "@prajwalrao/me-wi/style.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "me-wi Component Library Demo",
  description: "Interactive demo of all me-wi components with themes and variations",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-base-100 text-base-content">{children}</body>
    </html>
  );
}