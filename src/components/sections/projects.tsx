import { Plus } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import styles from "./projects.module.css";

export function Projects() {
  return (
    <section id="work" className="section work-section">
      <div className="container">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Selected engineering projects"
          description="Research and hands-on development in embedded systems, renewable energy, and intelligent monitoring."
        />
        <div className={styles.grid}>
          {projects.map((project) => (
            <Reveal key={project.id} className={styles.item}>
              <article
                className={styles.card}
                id={project.id}
                aria-labelledby={`${project.id}-title`}
              >
                <div className={styles.content}>
                  <p className={styles.category}>{project.category}</p>
                  <h3 id={`${project.id}-title`}>{project.shortTitle}</h3>
                  <p className={styles.description}>{project.description}</p>
                  <ul className={styles.tags} aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <details className={styles.details}>
                  <summary>
                    Project details
                    <Plus size={17} aria-hidden="true" />
                  </summary>
                  <div>
                    <p className={styles.fullTitle}>{project.title}</p>
                    {project.details.map((detail) => (
                      <p key={detail}>{detail}</p>
                    ))}
                  </div>
                </details>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
