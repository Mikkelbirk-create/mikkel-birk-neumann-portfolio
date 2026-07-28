import { skillGroups } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="skills section-pad" aria-labelledby="skills-title">
      <div className="page-shell">
        <Reveal className="skills-heading">
          <p className="section-index">05 / Skills &amp; tools</p>
          <h2 id="skills-title">A toolkit organised around the work—not the software.</h2>
        </Reveal>
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 70}>
              <div className="skill-group">
                <p><span>0{index + 1}</span>{group.label}</p>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill.title}>
                      <h3>{skill.title}</h3>
                      <p>{skill.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
