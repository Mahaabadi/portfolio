// src/components/project/ProjectOutcome.tsx
// The closing note of a project's story: what the work achieved, in human terms.
// Kept short and qualitative — impact, not metrics for their own sake.
// Self-contained (brings its own Container).

import { Container } from "@/components/layout/Container";

type ProjectOutcomeProps = {
  outcome: string;
};

export function ProjectOutcome({ outcome }: ProjectOutcomeProps) {
  return (
    <section style={{ paddingBlockStart: "var(--space-24)" }}>
      <Container>
        <div style={{ maxWidth: "42rem" }}>
          <h2
            style={{
              margin: 0,
              marginBottom: "var(--space-6)",
              fontSize: "var(--text-2xl)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "var(--color-ink)",
            }}
          >
            Outcome
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: "var(--text-lg)",
              lineHeight: 1.6,
              color: "var(--color-ink-muted)",
            }}
          >
            {outcome}
          </p>
        </div>
      </Container>
    </section>
  );
}