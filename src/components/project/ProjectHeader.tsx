// src/components/project/ProjectHeader.tsx
// The top of a project page: a quiet back link, the title, the impact line,
// and the context tags. The project-page counterpart to the homepage Hero —
// impact-led, calm, editorial. Self-contained (brings its own Container).

import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Tag } from "@/components/ui/Tag";
import { Project } from "@/lib/types";

type ProjectHeaderProps = {
  project: Project;
};

export function ProjectHeader({ project }: ProjectHeaderProps) {
  return (
    <header style={{ paddingBlockStart: "var(--space-16)" }}>
      <Container>
        {/* Back to the work list */}
        <Link
          href="/#work"
          className="text-link"
          style={{
            fontSize: "var(--text-base)",
            color: "var(--color-ink-muted)",
          }}
        >
          ← All work
        </Link>

        <div style={{ marginTop: "var(--space-8)", maxWidth: "46rem" }}>
          {/* Title */}
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              fontWeight: 600,
              color: "var(--color-ink)",
            }}
          >
            {project.title}
          </h1>

          {/* Impact — leads, per our principles */}
          <p
            style={{
              margin: 0,
              marginTop: "var(--space-6)",
              fontSize: "var(--text-xl)",
              lineHeight: 1.5,
              color: "var(--color-ink-muted)",
            }}
          >
            {project.impact}
          </p>

          {/* Context */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "var(--space-2)",
              marginTop: "var(--space-8)",
            }}
          >
            <Tag>{project.role}</Tag>
            <Tag>{project.context.year}</Tag>
            <Tag>{project.context.platform}</Tag>
            <Tag>{project.context.team}</Tag>
          </div>
        </div>
      </Container>
    </header>
  );
}