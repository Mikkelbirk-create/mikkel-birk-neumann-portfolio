import { Download, Menu, X } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { site } from "../data/portfolio";

const links = [
  ["Home", "home"],
  ["Approach", "approach"],
  ["Work", "work"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Contact", "contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = links
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const readingLine = window.scrollY + Math.max(120, window.innerHeight * 0.35);
        let current = sections[0]?.id ?? "home";

        for (const section of sections) {
          if (section.offsetTop <= readingLine) current = section.id;
          else break;
        }

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          current = sections.at(-1)?.id ?? current;
        }

        setActive(current);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("nav-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header" data-open={open}>
      <a className="brand" href="/#home" aria-label="Mikkel Birk Neumann, home" onClick={close}>
        MBN<span className="brand-dot">.</span>
      </a>
      <nav className="desktop-nav nav-menu" aria-label="Primary navigation">
        {links.map(([label, id], index) => (
          <a
            key={id}
            className={`nav-menu__link${active === id ? " nav-menu__link--current" : ""}`}
            href={`/#${id}`}
            data-section={id}
            aria-current={active === id ? "location" : undefined}
            style={{ "--i": index } as CSSProperties}
          >
            <span className="nav-menu__number">{String(index + 1).padStart(2, "0")}</span>
            <span className="nav-menu__text-wrap">
              <span className="nav-menu__text">
                <span className="nav-menu__word">{label}</span>
              </span>
            </span>
            <span className="nav-menu__bg" aria-hidden="true" />
          </a>
        ))}
      </nav>
      <a className="nav-cv desktop-cv" href={site.cv} download>
        CV <Download size={15} aria-hidden="true" />
      </a>
      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <div id="mobile-navigation" className="mobile-nav-wrap" aria-hidden={!open}>
        <nav className="mobile-nav nav-menu" aria-label="Mobile navigation">
          {links.map(([label, id], index) => (
            <a
              key={id}
              className={`nav-menu__link${active === id ? " nav-menu__link--current" : ""}`}
              href={`/#${id}`}
              data-section={id}
              aria-current={active === id ? "location" : undefined}
              onClick={close}
              style={{ "--i": index } as CSSProperties}
            >
              <span className="nav-menu__number">{String(index + 1).padStart(2, "0")}</span>
              <span className="nav-menu__text-wrap">
                <span className="nav-menu__text">
                  <span className="nav-menu__word">{label}</span>
                </span>
              </span>
              <span className="nav-menu__bg" aria-hidden="true" />
            </a>
          ))}
          <a className="mobile-cv" href={site.cv} download onClick={close}>
            Download CV <Download size={18} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
