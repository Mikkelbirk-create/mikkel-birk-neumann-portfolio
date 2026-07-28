import { ArrowUp } from "lucide-react";
import { site } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer-inner">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>Designed around evidence, built with care.</p>
        <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
