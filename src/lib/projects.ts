// src/lib/projects.ts
// The single source of truth for project content, plus helpers the project
// pages use to look up and navigate between projects.

import { Project } from "@/lib/types";

export const projects: Project[] = [
 {
    slug: "day-draft",
    title: "Day Draft — an AI planner that reduces decision fatigue for parents",
    impact:
      "Opens to a ready-made draft of the day and week, so parents spend their energy approving, tweaking, or skipping a plan instead of inventing one from a blank screen.",
    role: "Product Designer",
    context: { year: "2025", platform: "iOS app", team: "2 designers, 3 engineers" },
    cover: "/projects/day-draft-cover.png",
    featured: true,
    order: 1,
    decisions: [
      {
        tension:
          "Planning apps hand you an empty calendar and call it flexibility — but a blank screen is a tax paid by whoever is already most depleted.",
        choice:
          "Made Day Draft open to a complete, editable plan for the day and week, built from the family's routines, calendar, and past choices.",
        why:
          "Editing a draft costs a fraction of the energy of creating one — the app carries the hardest 80% and leaves parents only the part they alone can decide.",
      },
      {
        tension:
          "An AI confidently scheduling your family's life can feel less like help and more like being managed.",
        choice:
          "Kept every item a soft suggestion — approve, edit, swap, or skip in one tap, with skipping made as effortless as accepting.",
        why:
          "Authorship is what earns trust; a parent who never edits still needs to feel the day is theirs, not the algorithm's.",
      },
      {
        tension:
          "A generic 'optimized' schedule is just louder noise for a family that already knows its own rhythm.",
        choice:
          "Designed the draft to learn from what parents keep, edit, and skip, and to show why it suggested something, not just what.",
        why:
          "A draft only reduces load if it gets more right over time — otherwise every wrong guess becomes one more thing to fix.",
      },
    ],
    outcome:
      "A concept that reframes planning around momentum instead of the blank page: parents start from an editable draft they can trust, spend their attention on judgment rather than logistics, and carry noticeably less of the invisible load.",
    hasDeepDive: true,
    deepDive: {
      intro:
        "How a planner for overwhelmed parents became an app that drafts the day for you — and the design decisions that kept it feeling like support, not another system to maintain.",
      sections: [
        {
          heading: "Context & framing",
          body: [
            "Day Draft began with a mismatch I kept noticing: parents aren't short on planning tools, they're short on the energy those tools quietly demand. Calendars, to-do apps, and shared lists all assume a calm, organized person ready to fill in a blank grid. Most parents open their phone already at the end of their capacity.",
            "So I reframed the brief. The question stopped being 'how might we help parents plan better' and became 'how might we remove the cost of planning almost entirely.' Everything downstream — the draft-first model, the one-tap edits, the learning loop — traces back to that single shift.",
          ],
        },
        {
          heading: "Discovery & research",
          body: [
            "I ran conversations with parents across very different setups: single parents, dual-income households, and caregivers supporting children with additional needs. The specifics of their days varied wildly; the friction point didn't. The hardest moment was almost never executing the plan — it was facing the empty screen and deciding where to even start.",
            "One line from a mother of two became the product's compass: 'I don't need something to tell me what to do. I need something to react to.' That distinction — reacting versus generating — is the whole thesis of Day Draft.",
          ],
        },
        {
          heading: "Exploration & iteration",
          body: [
            "My first concepts were more conventional: a smart calendar that suggested items as you built your day. In testing they still felt heavy, because the blank calendar was doing the emotional damage before any suggestion appeared. The intelligence was real, but it arrived too late to matter.",
            "The turn came from inverting the default. Instead of suggesting into emptiness, the app opens with a finished, editable draft already in place. Parents stopped describing the experience as 'planning' and started describing it as 'editing' — and editing, they told us, felt dramatically lighter.",
          ],
        },
        {
          heading: "Decisions & tradeoffs",
          body: [
            "Keeping the draft a suggestion rather than an instruction meant deliberately holding back automation that looked too confident. I kept every edit one tap away and made skipping as easy as accepting, even though a tidier 'set it and forget it' flow tested as faster and cleaner.",
            "That was a conscious trade: some efficiency for a durable sense of authorship. The same instinct shaped how the draft learns — it adapts from what parents keep, edit, and skip, but surfaces its reasoning instead of silently optimizing, because a suggestion you can't question is one you can't fully trust.",
          ],
        },
        {
          heading: "Reflection",
          body: [
            "If I carried this further, I'd put most of the investment into the learning loop and its transparency. A draft only stays trustworthy if parents can see it improving from what they keep and skip — trust here is earned continuously, not granted once.",
            "The lesson that stayed with me generalizes beyond this app: for people running on empty, the most respectful thing a product can do is carry the first 80% of the effort, show its reasoning, and then get out of the way. The payoff parents described wasn't a tidier schedule — it was having enough left over to be present for the people the plan is for.",
          ],
        },
      ],
    },
  },
{
    slug: "multilingual-healthcare",
    title: "Multilingual healthcare intake",
    impact:
      "Helps patients who don't share the clinic's main language get through intake with understanding and dignity, turning a stressful language barrier into a calm, self-paced conversation.",
    role: "Product Designer",
    context: { year: "2024", platform: "Web app", team: "Solo designer, 2 engineers" },
    cover: "/projects/multilingual-healthcare-cover.png",
    featured: true,
    order: 2,
    decisions: [
      {
        tension:
          "In healthcare, a mistranslated symptom isn't an inconvenience — it can change a diagnosis.",
        choice:
          "Paired plain-language questions with visual confirmation, so a patient's answer is reflected back and confirmed before it counts.",
        why:
          "Comprehension has to be proven, not assumed; the safest interface is one that closes the loop on meaning.",
      },
      {
        tension:
          "Needing language help in a clinic often carries quiet shame, and asking staff to slow down can feel like being a burden.",
        choice:
          "Let patients move entirely at their own pace, privately, with no visible 'needs help' flag surfaced to staff.",
        why:
          "Dignity is what makes people honest; when the experience doesn't single them out, they share what actually matters.",
      },
      {
        tension:
          "Interpreters aren't always on hand, and clinic devices are often shared, low-end, and on slow connections.",
        choice:
          "Built a lightweight, offline-tolerant flow that runs on the hardware clinics actually have, and hands staff a clear summary at the end.",
        why:
          "Access that ignores the real setting isn't access — the design has to reduce friction for the people delivering care too, or it won't get used.",
      },
    ],
    outcome:
      "A calmer, more trustworthy intake that lowers the language barrier for patients while giving staff clearer information to act on — without adding steps to an already stretched workflow.",
    hasDeepDive: true,
  },
{
    slug: "jazz-preorder",
    title: "Jazz album preorder experience",
    impact:
      "Turns an album preorder into a moment of anticipation — helping fans feel connected to the artist and confident enough to commit months before release.",
    role: "Product Designer",
    context: { year: "2024", platform: "Web", team: "Solo designer, 1 engineer" },
    cover: "/projects/jazz-preorder-cover.png",
    featured: true,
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