// src/components/sections/SelectedWork.tsx
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/lib/projects";
import styles from "./SelectedWork.module.css";

// The flagship is first; keep the remaining featured projects in their chosen order.
const featured = projects
  .filter((project) => project.featured)
  .sort((a, b) => {
    if (a.slug !== b.slug) {
      if (a.slug === "gradcircle") return -1;
      if (b.slug === "gradcircle") return 1;
    }
    return a.order - b.order;
  });

export function SelectedWork() {
  return (
    <section id="work" className={styles.section}>
      <Container>
        <header className="maha-work-header">
          <p className="maha-work-label">Selected projects</p>
          <h2 className="maha-work-title">My Work</h2>
          <p className="maha-work-intro">From research and problem framing to prototyping and usability evaluation, these projects demonstrate how I translate evidence into design decisions.</p>
        </header>

        <div className={styles.grid}>
          {featured.map((project) => (
            <div
              key={project.slug}
              className={project.slug === "gradcircle" ? styles.featured : undefined}
            >
              <ProjectCard project={project} prominent={project.slug === "gradcircle"} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
