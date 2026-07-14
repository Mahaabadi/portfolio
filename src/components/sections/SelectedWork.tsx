// src/components/sections/SelectedWork.tsx
// The heart of the homepage: a few featured projects as product stories.
// Reads from projects.ts, shows the impact line first, and links to each project.
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/lib/projects";

// Show only featured projects, in their chosen order.
const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order);

const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function SelectedWork() {
  const reduce = useReducedMotion();

  return (
    <section id="work" style={{ paddingBlock: "var(--space-24)" }}>
      <Container>
        <SectionHeader
          label="Selected work"
          title="A few products worth exploring"
          intro="Where understanding people closely led to calmer, clearer software."
        />

        <motion.div
          className="work-grid"
          variants={reduce ? undefined : group}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-80px" }}
        >
          {featured.map((project) => (
            <motion.div key={project.slug} variants={reduce ? undefined : item}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}