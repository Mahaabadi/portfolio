import type { Metadata } from "next";
import { DM_Sans, Lora, Kalam } from "next/font/google";
import "./globals.css";
import "./portfolio-home-refinement.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-handwritten",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maha Abadi — UX Designer and Researcher",
  description:
    "Designing products that help people feel more capable, connected, and supported.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${lora.variable} ${kalam.variable}`}
    >
      <body>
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