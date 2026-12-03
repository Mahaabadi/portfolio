// src/components/ui/ProjectCard.tsx
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/types";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  prominent?: boolean;
};

export function ProjectCard({ project, prominent = false }: ProjectCardProps) {
  const flagship = prominent && project.slug === "gradcircle";
  const titleId = `project-card-${project.slug}-title`;
  const actionId = `project-card-${project.slug}-action`;

  // The GradCircle skills reflect Maha's documented contribution.
  // The remaining projects use their existing roles and platforms.
  const tags = flagship
    ? ["UX Research", "Product Design", "Claude Design"]
    : [project.role, project.context.platform];

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`${styles.card}${flagship ? ` ${styles.flagship}` : ""}`}
      aria-labelledby={`${titleId} ${actionId}`}
    >
      {flagship ? (
        <div className={styles.flagshipVisual}>
          <div className={styles.visualHeader}>
            <span className={styles.annotation}>Featured project</span>
            <span className={styles.campus}>UW · HCDE</span>
          </div>
          <div className={styles.laptop} aria-hidden="true">
            <div className={styles.display}>
              <div className={styles.camera} />
              <div className={styles.screen}>
                <Image
                  src="/gradcircle/visuals/prototype-dashboard.webp"
                  alt=""
                  fill
                  sizes="(max-width: 720px) 85vw, (max-width: 1200px) 70vw, 760px"
                  className={styles.dashboard}
                />
              </div>
            </div>
            <div className={styles.base}>
              <div className={styles.notch} />
            </div>
            <div className={styles.baseEdge} />
          </div>
        </div>
      ) : (
        <div className={styles.cover}>
          <Image
            src={project.cover}
            alt=""
            fill
            sizes="(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 560px"
            className={styles.coverImage}
          />
        </div>
      )}

      <div className={styles.copy}>
        <div className={styles.headingRow}>
          <h3 id={titleId} className={styles.title}>{project.title}</h3>
          <span className={styles.year}>{project.context.year}</span>
        </div>

        <p className={styles.impact}>{project.impact}</p>

        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>

        <span id={actionId} className={styles.action}>
          View case study <span aria-hidden="true" className={styles.arrow}>→</span>
        </span>
      </div>
    </Link>
  );
}
