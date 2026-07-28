import { Download } from "lucide-react";
import { site, timeline } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="experience section-pad" aria-labelledby="experience-title">
      <div className="page-shell">
        <Reveal className="section-intro experience-intro">
          <p className="section-index">04 / Experience</p>
          <h2 id="experience-title">A hands-on path into design engineering.</h2>
          <a className="button button--outline" href={site.cv} download>
            Download CV <Download size={17} aria-hidden="true" />
          </a>
        </Reveal>
        <ol className="timeline">
          {timeline.map((entry, index) => (
            <Reveal key={`${entry.period}-${entry.title}`} delay={Math.min(index * 45, 160)}>
              <li className="timeline-entry">
                <div className="timeline-marker" aria-hidden="true"><span /></div>
                <p className="timeline-period">{entry.period}</p>
                <div className="timeline-main">
                  <div className="timeline-heading">
                    <h3>{entry.title}</h3>
                    <span>{entry.type}</span>
                  </div>
                  <p className="timeline-org">{entry.organization}</p>
                  <p>{entry.description}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
        <p className="cv-fallback">Prefer the complete document? <a href={site.cv} download>Download the CV</a>.</p>
      </div>
    </section>
  );
}
