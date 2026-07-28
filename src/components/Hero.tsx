import { animate, stagger } from "animejs";
import { ArrowDownRight, FileText } from "lucide-react";
import { useEffect, useRef } from "react";
import { site } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DotField } from "./DotField";
import { Highlighter } from "./Highlighter";
import { HeroLanyard } from "./HeroLanyard";
import { KineticText } from "@/components/ui/kinetic-text";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    const elements = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");
    const animation = animate(elements, {
      opacity: [0, 1],
      y: [30, 0],
      duration: 760,
      delay: stagger(90, { start: 180 }),
      ease: "out(5)",
    });
    return () => {
      animation.cancel();
    };
  }, [reduced]);

  return (
    <section ref={rootRef} id="home" className="hero" aria-labelledby="hero-title">
      <DotField />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-grid page-shell">
        <div className="hero-copy">
          <p className="eyebrow" data-hero-reveal>
            <span className="status-dot" aria-hidden="true" /> Design &amp; Innovation Engineer · Denmark
          </p>
          <h1 id="hero-title" aria-label={site.name} data-hero-reveal>
            <KineticText as="span" text="Mikkel Birk" className="kinetic-name-line flex-nowrap" />
            <span className="kinetic-name-row" aria-hidden="true">
              <KineticText as="span" text="Neumann" className="kinetic-name-line flex-nowrap" />
              <span className="accent-dot">.</span>
            </span>
          </h1>
          <p className="hero-statement" data-hero-reveal>
            I design at the intersection of <Highlighter>people and technology</Highlighter>, shaped by real-world needs.
          </p>
          <p className="hero-intro" data-hero-reveal>{site.intro}</p>
          <div className="hero-actions" data-hero-reveal>
            <a className="button button--dark" href="#approach">
              How I work <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a className="button button--text" href={site.cv} download>
              Download CV <FileText size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-card" data-hero-reveal><HeroLanyard /></div>
      </div>
    </section>
  );
}
