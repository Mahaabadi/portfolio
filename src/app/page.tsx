// src/app/page.tsx
// The homepage — composes the five sections in order.
// Each section brings its own Container and spacing.

import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Thread } from "@/components/sections/Thread";
import { HumanNote } from "@/components/sections/HumanNote";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Thread />
      <HumanNote />
      <ClosingCTA />
    </>
  );
}