// src/lib/projects.ts
// The single source of truth for project content, plus helpers the project
// pages use to look up and navigate between projects.

import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "gradcircle",
    title: "GradCircle",
    impact: "Exploring how UW graduate students discover and participate in campus communities.",
    role: "UX Research & Design",
    context: {
      year: "2026",
      platform: "Web prototype",
      team: "4 UX designers",
    },
    cover: "/projects/gradcircle-cover.png",
    featured: true,
    order: 1,
    decisions: [],
    outcome: "An interactive academic prototype grounded in observation, interviews, survey context, and usability evaluation.",
    hasDeepDive: false,
  },
 {
    slug: "co-parent-ai",
    title: "Co-Parent AI",
    impact: "An independent AI-assisted concept designed around the invisible mental load of parenting, with human judgment and control at its center.",
    role: "Independent UX Researcher & Product Designer",
    context: { year: "2025", platform: "Mobile app concept", team: "Solo project" },
    cover: "/projects/co-parent-ai-cover.png",
    featured: true,
    order: 2,
    decisions: [
      {
        tension: "Recurring decisions add to the invisible mental load of parenting.",
        choice: "Design a Decision Inbox that batches routine suggestions.",
        why: "Parents can review what needs their input instead of planning from scratch.",
      },
      {
        tension: "Real life does not follow a fixed plan.",
        choice: "Provide Plan B for reviewing changes before applying them.",
        why: "Recovery and flexibility matter more than a perfect schedule.",
      },
      {
        tension: "Constant notifications can work against being present.",
        choice: "Create Presence Mode to hold routine decisions.",
        why: "The product should support disengagement rather than maximize attention.",
      },
    ],
    outcome: "Independent Figma concept informed by three exploratory interviews, competitive review and eight core workflows. The interactive simulation demonstrates design decisions and proposed refinements; no measured product outcomes.",
    hasDeepDive: false,
  },
{
    slug: "multilingual-healthcare",
    title: "Multilingual Health Services",
    impact: "Exploring how language-matched care, insurance filters and multilingual resources could make healthcare easier to navigate.",
    role: "UX Research & Design",
    context: { year: "2024", platform: "Mobile app concept", team: "4 designers; individual product design" },
    cover: "/projects/multilingual-healthcare-cover.png",
    featured: true,
    order: 3,
    decisions: [
      {
        tension: "Language barriers affect confidence in care.",
        choice: "Lead with provider language preferences.",
        why: "Comfort using English in everyday life does not necessarily mean comfort describing health concerns in English.",
      },
      {
        tension: "Cost and coverage determine which options are realistic.",
        choice: "Include insurance preferences before search results.",
        why: "Practical access constraints can influence whether care is a viable option.",
      },
      {
        tension: "Card sorting revealed related provider preferences and appointment actions.",
        choice: "Connect discovery, selection and booking.",
        why: "The information architecture follows the relationships observed in the card sort.",
      },
    ],
    outcome: "Tested academic mobile prototype, with four moderated usability sessions and recommendations for further validation with intended patients.",
    hasDeepDive: false,
  },

];

/** Preserved for future use; not included in public project navigation. */
export const archivedProjects: Project[] = [
  {
    slug: "jazz-preorder",
    title: "Jazz album preorder experience",
    impact:
      "Turns an album preorder into a moment of anticipation — helping fans feel connected to the artist and confident enough to commit months before release.",
    role: "Product Designer",
    context: { year: "2024", platform: "Web", team: "Solo designer, 1 engineer" },
    cover: "/projects/jazz-preorder-cover.png",
    featured: false,
    order: 3,
    decisions: [
      {
        tension:
          "A preorder asks people to pay for something that doesn't exist yet — most pages treat it as a checkout and give fans nothing to believe in.",
        choice:
          "Led with the record's story and sound — the artist's voice, studio texture, the reason the album exists — before surfacing a single price.",
        why:
          "People commit to a preorder out of connection and anticipation, not persuasion; the page has to earn belief before it asks for money.",
      },
      {
        tension:
          "Anticipation fades fast, and a flat, templated product page quietly kills the mood the music is trying to create.",
        choice:
          "Built the page as a slow, atmospheric scroll, with typography, imagery, and pacing tuned to the album's mood rather than a generic store layout.",
        why:
          "The visual craft is a promise about the music; when the page feels like the record, the wait becomes part of the experience instead of a delay.",
      },
      {
        tension:
          "Paying now for something that ships months later breeds hesitation at the exact moment of commitment.",
        choice:
          "Made the preorder flow quietly reassuring — clear about what you get, when it ships, and what happens next — without breaking the mood with hard-sell urgency.",
        why:
          "Confidence, not pressure, is what closes a preorder; being honest about the wait is what lets someone say yes and feel good about it.",
      },
    ],
    outcome:
      "A preorder experience that feels like an invitation into the artist's world rather than a checkout — building anticipation and confidence in the same breath, so buying early feels like joining something instead of taking a risk.",
    hasDeepDive: false,
  },
];

/* ---------------------------------------------
   HELPERS — used by the homepage and project pages.
--------------------------------------------- */

/** Featured projects for the homepage, in their chosen order. */
export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order);
}

/** Find a single project by its slug. Returns undefined if none matches. */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The next project in order, wrapping around to the first after the last.
 *  Used for the "next project" link at the bottom of a project page. */
export function getNextProject(currentSlug: string): Project {
  const ordered = [...projects].sort((a, b) => a.order - b.order);
  const index = ordered.findIndex((p) => p.slug === currentSlug);
  // (index + 1) % length wraps the last project back to the first.
  return ordered[(index + 1) % ordered.length];
}
