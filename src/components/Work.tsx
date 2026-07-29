import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { projects, thesisProject, type Project } from "../data/portfolio";
import { Highlighter } from "./Highlighter";
import { ProjectDialog } from "./ProjectDialog";
import { Reveal } from "./Reveal";

const projectOrder = ["precision-agriculture", "interactive-game-table", "xr-language-learning"];
const allProjects = [
  thesisProject,
  ...projectOrder
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project)),
];

export function Work() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const openFromExternalButton = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-open-project]");
      if (!target) return;
      const project = allProjects.find((item) => item.slug === target.dataset.openProject);
      if (project) setSelected(project);
    };
    document.addEventListener("click", openFromExternalButton);
    return () => document.removeEventListener("click", openFromExternalButton);
  }, []);

  return (
    <section id="work" className="work section-pad" aria-labelledby="work-title">
      <div className="page-shell">
        <Reveal className="section-intro work-intro">
          <p className="section-index">02 / Selected work</p>
          <h2 id="work-title">Different mediums. The same instinct to <Highlighter>look underneath</Highlighter>.</h2>
          <p className="lede">My work spans complex product development, IoT hardware, mechatronics and digital experiences. Across them, I frame the system, connect stakeholder needs with technical requirements, integrate components and use prototypes and tests to make better engineering decisions.</p>
        </Reveal>

        <div className="project-list">
          {allProjects.map((project, index) => (
            <Reveal key={project.slug} delay={Math.min(index * 50, 180)}>
              <article className={`project-card project-card--${index === 0 ? "featured" : "standard"}`}>
                <button
                  className="project-image-button"
                  type="button"
                  data-analytics-project={project.slug}
                  onClick={() => setSelected(project)}
                  aria-label={`Open ${project.title} case study`}
                >
                  <img src={project.image} alt={project.imageAlt} loading={index > 1 ? "lazy" : "eager"} />
                  <span className="project-open"><ArrowUpRight aria-hidden="true" /> View case study</span>
                </button>
                <div className="project-card__copy">
                  <div className="project-meta">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{project.kicker}</span>
                    {project.year && <span>{project.year}</span>}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul className="project-tags" aria-label="Project skills">
                    {project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <button
                    className="text-link"
                    type="button"
                    data-analytics-project={project.slug}
                    onClick={() => setSelected(project)}
                  >
                    Read case study <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
