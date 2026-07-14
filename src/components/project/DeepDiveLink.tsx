// src/components/project/DeepDiveLink.tsx
// The optional "go deeper" invitation on a Layer 2 project page.
// Rendered only when a project has deep-dive content, so it never leads to a 404.
// Self-contained (brings its own Container).

import Link from "next/link";
import { Container } from "@/components/layout/Container";

type DeepDiveLinkProps = {
  slug: string;
};

export function DeepDiveLink({ slug }: DeepDiveLinkProps) {
  return (
    <section style={{ paddingBlockStart: "var(--space-24)" }}>
      <Container>
        <div
          style={{
            maxWidth: "42rem",
            padding: "var(--space-8)",
            border: "1px solid var(--color-line)",
            borderRadius: "var(--radius)",
            background: "var(--color-surface)",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "var(--text-sm)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-ink-soft)",
            }}
          >
            Want the full story?
          </p>

          <Link
            href={`/work/${slug}/deep-dive`}
            className="text-link"
            style={{
              display: "inline-block",
              marginTop: "var(--space-3)",
              fontSize: "var(--text-xl)",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: "var(--color-ink)",
            }}
          >
            Go deeper — research, tradeoffs, and reflection →
          </Link>
        </div>
      </Container>
    </section>
  );
}