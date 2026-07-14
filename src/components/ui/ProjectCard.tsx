// src/components/ui/ProjectCard.tsx
// A single project preview for the Selected Work section.
// Leads with the impact line (effect on people), then the title and quick context.

import Link from "next/link";
import Image from "next/image";
import { Project } from "@/lib/types";
import { Tag } from "@/components/ui/Tag";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="project-card"
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        borderRadius: "var(--radius)",
      }}
    >
      {/* Cover image */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 10",
          overflow: "hidden",
          borderRadius: "var(--radius)",
          border: "1px solid var(--color-line)",
          background: "var(--color-surface)",
        }}
      >
        <Image
          src={project.cover}
          alt={`${project.title} — cover`}
          fill
          sizes="(max-width: 720px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Text */}
      <div style={{ marginTop: "var(--space-4)" }}>
        {/* Impact leads — the effect on people */}
        <p
          style={{
            margin: 0,
            fontSize: "var(--text-lg)",
            fontWeight: 500,
            color: "var(--color-ink)",
            lineHeight: 1.4,
          }}
        >
          {project.impact}
        </p>

        {/* Title — an <h3> for document structure, styled to stay quieter than the impact line */}
        <h3
          style={{
            margin: 0,
            marginTop: "var(--space-2)",
            fontSize: "var(--text-base)",
            fontWeight: 400,
            color: "var(--color-ink-soft)",
          }}
        >
          {project.title}
        </h3>

        {/* Quick context */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-2)",
            marginTop: "var(--space-4)",
          }}
        >
          <Tag>{project.context.year}</Tag>
          <Tag>{project.context.platform}</Tag>
        </div>
      </div>
    </Link>
  );
}