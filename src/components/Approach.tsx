import { ArrowDown, Check, CircleDot, Search, TestTubeDiagonal, Wrench } from "lucide-react";
import { thesisProject } from "../data/portfolio";
import { Highlighter } from "./Highlighter";
import { Reveal } from "./Reveal";

const stages = [
  { number: "01", title: "Understand the whole system", detail: "Start with the objective, stakeholders, technology and context. Map functions, interfaces and constraints before committing to a solution.", icon: Wrench },
  { number: "02", title: "Ground it in reality", detail: "Study current workflows, technical conditions and practical limitations. Good decisions begin with how things actually work.", icon: CircleDot },
  { number: "03", title: "Find where to focus", detail: "Separate symptoms from causes, connect friction to underlying functions and choose the uncertainty worth resolving first.", icon: Search },
  { number: "04", title: "Turn insight into system decisions", detail: "Translate what I learn into requirements, architecture choices, success criteria and hypotheses that a team can design, build and test against.", icon: Check },
  { number: "05", title: "Make to learn", detail: "Choose the fastest useful medium—sketch, code, CAD or physical prototype—and give every iteration a question to answer.", icon: TestTubeDiagonal },
  { number: "06", title: "Verify, validate and integrate", detail: "Test technical performance, usability, feasibility and interfaces under realistic conditions, then carry the evidence into the next decision.", icon: ArrowDown },
] as const;

export function Approach() {
  return (
    <section id="approach" className="approach section-pad" aria-labelledby="approach-title">
      <div className="page-shell">
        <Reveal className="section-intro approach-intro">
          <p className="section-index">01 / Approach</p>
          <h2 id="approach-title">Good solutions start before the idea.</h2>
          <p className="lede">
            I like to <Highlighter tone="blue">make uncertainty testable</Highlighter>: understand the system before choosing a solution, connect ambition with technical reality, and let evidence sharpen the next move.
          </p>
        </Reveal>

        <div className="approach-layout">
          <Reveal className="approach-sticky">
            <p className="mini-label">How I work</p>
            <h3>From ambiguity to something we can test.</h3>
            <p>
              I am most useful when a problem crosses boundaries: mechanics and software, stakeholder needs and technical requirements, strategy and implementation. The tools change; the systems logic stays consistent.
            </p>
            <div className="thesis-result">
              <span className="result-number">↻</span>
              <span>evidence moves the work forward</span>
            </div>
            <div className="result-list" aria-label="Working principles">
              <span>Observe before assuming</span>
              <span>Test the riskiest uncertainty</span>
              <span>Make learning visible</span>
            </div>
            <button className="text-link" type="button" data-open-project={thesisProject.slug}>
              See the process in practice <span aria-hidden="true">↗</span>
            </button>
          </Reveal>

          <ol className="approach-steps">
            {stages.map(({ number, title, detail, icon: Icon }, index) => (
              <Reveal key={number} delay={index * 55}>
                <li className="approach-step">
                  <span className="step-number">{number}</span>
                  <Icon className="step-icon" size={21} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
