// src/lib/types.ts
// The shape of our content. Everything that renders a project reads from these types,
// so a project is data — never hardcoded JSX.

/** A single judgment call in a project — the core of "judgment over process." */
export type Decision = {
  tension: string; // the problem or tradeoff at stake
  choice: string;  // what you decided to do
  why: string;     // the reasoning — this is the part that matters
};

/** Quick context shown near the top of a project. */
export type ProjectContext = {
  year: string;
  platform: string; // e.g. "iOS app", "Web dashboard"
  team: string;     // e.g. "Solo", "2 designers, 4 engineers"
};

/** One section of a deep dive (Layer 3): a heading plus one or more paragraphs.
 *  Modeled as an ordered list so the story reads top to bottom, editorially. */
export type DeepDiveSection = {
  heading: string;   // e.g. "Discovery & research"
  body: string[];    // paragraphs, in order
};

/** The optional long-form case study behind a project.
 *  Only projects with hasDeepDive: true provide this. */
export type DeepDive = {
  intro: string;              // a short framing line under the title
  sections: DeepDiveSection[]; // the full story, section by section
};

/** One case study. This is the single source of truth for a project's content. */
export type Project = {
  slug: string;        // URL id, e.g. "day-draft" -> /work/day-draft
  title: string;
  impact: string;      // ONE line about the effect on people — leads everywhere
  role: string;
  context: ProjectContext;
  cover: string;       // path to the cover image in /public
  featured: boolean;   // if true, shows on the homepage
  order: number;       // controls sort order
  decisions: Decision[]; // 2–4 key decisions (Layer 2)
  outcome: string;     // qualitative result; metrics only where they help
  hasDeepDive: boolean; // whether a Layer 3 deep-dive page exists
  deepDive?: DeepDive; // the deep-dive content, present only when hasDeepDive is true
};