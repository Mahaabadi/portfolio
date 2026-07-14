// src/components/project/ProjectDecisions.tsx
// The core of a project page: the key decisions, each framed as
// tension → choice → why. This is where "judgment over process" lives.
// Self-contained (brings its own Container).

import { Container } from "@/components/layout/Container";
import { Decision } from "@/lib/types";

type ProjectDecisionsProps = {
  decisions: Decision[];
};

export function ProjectDecisions({ decisions }: ProjectDecisionsProps) {
  return (
    <section style={{ paddingBlockStart: "var(--space-24)" }}>
      <Container>
        <div style={{ maxWidth: "42rem" }}>
          <h2
            style={{
              margin: 0,
              marginBottom: "var(--space-12)",
              fontSize: "var(--text-2xl)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "var(--color-ink)",
            }}
          >
            The decisions that mattered
          </h2>

          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gap: "var(--space-16)",
            }}
          >
            {decisions.map((decision) => (
              <li key={decision.choice}>
                {/* The tension */}
                <p
                  style={{
                    margin: 0,
                    fontSize: "var(--text-sm)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--color-ink-soft)",
                  }}
                >
                  The tension
                </p>
                <p
                  style={{
                    margin: 0,
                    marginTop: "var(--space-2)",
                    fontSize: "var(--text-lg)",
                    lineHeight: 1.5,
                    color: "var(--color-ink-muted)",
                  }}
                >
                  {decision.tension}
                </p>

                {/* The choice — most prominent */}
                <p
                  style={{
                    margin: 0,
                    marginTop: "var(--space-6)",
                    fontSize: "var(--text-xl)",
                    lineHeight: 1.4,
                    fontWeight: 500,
                    color: "var(--color-ink)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {decision.choice}
                </p>

                {/* The why */}
                <p
                  style={{
                    margin: 0,
                    marginTop: "var(--space-4)",
                    fontSize: "var(--text-lg)",
                    lineHeight: 1.6,
                    color: "var(--color-ink-muted)",
                  }}
                >
                  {decision.why}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}