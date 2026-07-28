import { animate } from "animejs";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;
    dialog.showModal();
    document.body.classList.add("modal-open");
    const surface = dialog.querySelector(".project-dialog__surface");
    if (!reduced && surface) {
      animate(surface, {
        opacity: [0, 1],
        y: [32, 0],
        scale: [0.985, 1],
        duration: 520,
        ease: "out(5)",
      });
    }
    return () => {
      document.body.classList.remove("modal-open");
      if (dialog.open) dialog.close();
    };
  }, [project, reduced]);

  if (!project) return null;

  return (
    <dialog ref={dialogRef} className="project-dialog" onClose={onClose} onCancel={onClose}>
      <article className="project-dialog__surface">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close project">
          <X aria-hidden="true" />
        </button>
        <header className="project-dialog__header">
          <p>{project.kicker}{project.year ? ` · ${project.year}` : ""}</p>
          <h2>{project.title}</h2>
          <p className="dialog-summary">{project.summary}</p>
        </header>
        <img className="dialog-hero-image" src={project.image} alt={project.imageAlt} />
        <div className="project-story">
          <section>
            <p className="mini-label">Context / problem</p>
            <p>{project.context}</p>
          </section>
          <section>
            <p className="mini-label">My role</p>
            <p>{project.role}</p>
          </section>
          <section className="project-story--wide">
            <p className="mini-label">Process</p>
            <div>
              <p>{project.process}</p>
              <ol className="process-highlights" aria-label="Process highlights">
                {project.processHighlights.map((highlight, index) => (
                  <li key={highlight}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <section className="project-story--wide outcome-block">
            <p className="mini-label">Outcome</p>
            <p>{project.outcome}</p>
          </section>
        </div>
        <ul className="dialog-tags" aria-label="Skills and technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {project.gallery.length > 1 && (
          <div className="dialog-gallery">
            {project.gallery.slice(1).map((image, index) => (
              <img key={image} src={image} alt={`${project.title}, supporting visual ${index + 1}`} loading="lazy" />
            ))}
          </div>
        )}
      </article>
    </dialog>
  );
}
