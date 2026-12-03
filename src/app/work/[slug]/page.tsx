// src/app/work/[slug]/page.tsx
// The dynamic project page (Layer 2 — the concise story).
// This file only fetches data and composes the project-page components.

import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import {
  projects,
  getProjectBySlug,
  getNextProject,
} from "@/lib/projects";
import { GradCircleCaseStudy } from "@/components/project/GradCircleCaseStudy";
import { MultilingualHealthCaseStudy } from "@/components/project/MultilingualHealthCaseStudy";
import { CoParentCaseStudy } from "@/components/project/CoParentCaseStudy";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { ProjectDecisions } from "@/components/project/ProjectDecisions";
import { ProjectOutcome } from "@/components/project/ProjectOutcome";
import { DeepDiveLink } from "@/components/project/DeepDiveLink";
import { NextProjectLink } from "@/components/project/NextProjectLink";

// Pre-build a page for each known project slug.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Per-page metadata for the browser tab and link previews.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return { title: `${project.title} — Maha`, description: project.impact };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "day-draft") redirect("/work/co-parent-ai");
  const project = getProjectBySlug(slug);

  // Unknown slug → 404.
  if (!project) {
    notFound();
  }

  const next = getNextProject(project.slug);

  if (slug === "co-parent-ai") {
    return <CoParentCaseStudy />;
  }

  if (slug === "multilingual-healthcare") {
    return <MultilingualHealthCaseStudy />;
  }

  if (slug === "gradcircle") {
    return <GradCircleCaseStudy />;
  }

  return (
    <article>
      <ProjectHeader project={project} />
      <ProjectDecisions decisions={project.decisions} />
      <ProjectOutcome outcome={project.outcome} />
      {project.deepDive && <DeepDiveLink slug={project.slug} />}
      <NextProjectLink next={next} />
    </article>
  );
}