// src/app/layout.tsx
// The root shell wrapped around every page: fonts, skip link, nav, footer.
// Anything here appears on all pages automatically.

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

// Load Inter and expose it as the --font-sans variable used in globals.css.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maha — Product Designer & Design Engineer",
  description:
    "Designing products that help people feel more capable, connected, and supported.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {/* Accessibility: lets keyboard users jump straight to the content */}
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}