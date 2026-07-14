// src/app/work/[slug]/deep-dive/page.tsx
// The optional Layer 3 deep dive: the full, editorial story behind a project.
// Only renders when the project actually has deepDive content — otherwise 404s.

import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { projects, getProjectBySlug } from "@/lib/projects";

// Pre-build a deep-dive page only for projects that have deep-dive content.
export function generateStaticParams() {
  return projects
    .filter((project) => project.deepDive)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project?.deepDive) return { title: "Deep dive not found" };
  return {
    title: `${project.title} — Deep dive — Maha`,
    description: project.deepDive.intro,
  };
}

export default async function DeepDivePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  // No project, or a project without deep-dive content → 404.
  if (!project?.deepDive) {
    notFound();
  }

  const { deepDive } = project;

  return (
    <article style={{ paddingBlockStart: "var(--space-16)", paddingBlockEnd: "var(--space-24)" }}>
      {/* Header */}
      <header>
        <Container>
          <Link
            href={`/work/${project.slug}`}
            className="text-link"
            style={{ fontSize: "var(--text-base)", color: "var(--color-ink-muted)" }}
          >
            ← Back to overview
          </Link>

          <div style={{ marginTop: "var(--space-8)", maxWidth: "46rem" }}>
            <p
              style={{
                margin: 0,
                fontSize: "var(--text-sm)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--color-ink-soft)",
              }}
            >
              Deep dive
            </p>

            <h1
              style={{
                margin: 0,
                marginTop: "var(--space-3)",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                fontWeight: 600,
                color: "var(--color-ink)",
              }}
            >
              {project.title}
            </h1>

            <p
              style={{
                margin: 0,
                marginTop: "var(--space-6)",
                fontSize: "var(--text-xl)",
                lineHeight: 1.5,
                color: "var(--color-ink-muted)",
              }}
            >
              {deepDive.intro}
            </p>
          </div>
        </Container>
      </header>

      {/* Body — the sections, in order */}
      {deepDive.sections.map((section) => (
        <section key={section.heading} style={{ paddingBlockStart: "var(--space-24)" }}>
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
                {section.heading}
              </h2>

              <div style={{ display: "grid", gap: "var(--space-4)" }}>
                {section.body.map((paragraph, i) => (
                  <p
                    key={i}
                    style={{
                      margin: 0,
                      fontSize: "var(--text-lg)",
                      lineHeight: 1.7,
                      color: "var(--color-ink-muted)",
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Container>
        </section>
      ))}

      {/* Return link */}
      <div style={{ marginTop: "var(--space-24)" }}>
        <Container>
          <div
            style={{
              paddingTop: "var(--space-12)",
              borderTop: "1px solid var(--color-line)",
              maxWidth: "42rem",
            }}
          >
            <Link
              href={`/work/${project.slug}`}
              className="text-link"
              style={{ fontSize: "var(--text-lg)", fontWeight: 500, color: "var(--color-ink)" }}
            >
              ← Back to {project.title}
            </Link>
          </div>
        </Container>
      </div>
    </article>
  );
}