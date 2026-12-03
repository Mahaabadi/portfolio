import type { Metadata } from "next";
import { AboutJournal } from "@/components/about/AboutJournal";

export const metadata: Metadata = {
  title: "About Maha Abadi — UX Design & Research",
  description:
    "Understanding people. Questioning systems. Designing for inclusion. Explore Maha Abadi’s design practice, research background, and mission.",
};

export default function AboutPage() {
  return <AboutJournal />;
}
