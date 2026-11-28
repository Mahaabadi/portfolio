// src/app/page.tsx
// The homepage — composes the three sections in order.
// Each section brings its own Container and spacing.

import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ClosingCTA />
    </>
  );
}
