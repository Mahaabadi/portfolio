// src/components/project/NextProjectLink.tsx
// The end-of-page link that carries the reader to the next project,
// keeping them moving through the work. Self-contained (brings its own Container).

import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Project } from "@/lib/types";

type NextProjectLinkProps = {
  next: Project;
};

export function NextProjectLink({ next }: NextProjectLinkProps) {
  return (
    <Container>
      <nav
        aria-label="Next project"
        style={{
          marginTop: "var(--space-24)",
          paddingTop: "var(--space-12)",
          paddingBottom: "var(--space-16)",
          borderTop: "1px solid var(--color-line)",
        }}
      >
        <Link
          href={`/work/${next.slug}`}
          className="text-link"
          style={{
            textDecoration: "none",
            color: "inherit",
            display: "inline-block",
          }}
        >
          <span
            style={{
              fontSize: "var(--text-sm)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-ink-soft)",
            }}
          >
            Next project
          </span>
          <span
            style={{
              display: "block",
              marginTop: "var(--space-2)",
              fontSize: "var(--text-xl)",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: "var(--color-ink)",
            }}
          >
            {next.title} →
          </span>
        </Link>
      </nav>
    </Container>
  );
}