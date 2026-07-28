import { ArrowLeft, Download, Mail, Phone, Printer } from "lucide-react";
import { site, skillGroups, timeline } from "../data/portfolio";

export function CvPage() {
  return (
    <main className="cv-page">
      <div className="cv-toolbar">
        <a href="/"><ArrowLeft size={17} /> Portfolio</a>
        <div>
          <button type="button" onClick={() => window.print()}><Printer size={17} /> Print</button>
          <a href={site.cv} download><Download size={17} /> Original PDF</a>
        </div>
      </div>
      <article className="cv-sheet">
        <header>
          <p>Curriculum Vitae</p>
          <h1>{site.name}</h1>
          <p className="cv-title">{site.title}</p>
          <div className="cv-contact">
            <a href={`mailto:${site.email}`}><Mail size={15} />{site.email}</a>
            <a href={`tel:${site.phone.replaceAll(" ", "")}`}><Phone size={15} />{site.phone}</a>
          </div>
        </header>
        <section>
          <h2>Profile</h2>
          <p>
            Design &amp; Innovation Engineer with a focus on complex technical systems and a practical background as a certified electrician. I combine systems thinking, stakeholder insight and engineering methods to frame complex problems, develop requirements and architectures, integrate technologies and carry solutions through prototyping, verification and validation.
          </p>
        </section>
        <section>
          <h2>Experience &amp; education</h2>
          <div className="cv-timeline">
            {timeline.map((entry) => (
              <div key={`${entry.period}-${entry.title}`}>
                <p className="cv-period">{entry.period}</p>
                <div>
                  <h3>{entry.title} <span>· {entry.organization}</span></h3>
                  <p>{entry.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>Capabilities</h2>
          <div className="cv-skills">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3>{group.label}</h3>
                <p>{group.skills.map((skill) => skill.title).join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>Personal</h2>
          <p>Outside work, I enjoy running, cycling and being active outdoors. When travelling, I make time to dive, hike and explore new places.</p>
        </section>
      </article>
    </main>
  );
}
