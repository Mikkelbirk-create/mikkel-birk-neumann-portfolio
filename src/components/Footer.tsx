import { ArrowUp } from "lucide-react";
import { site } from "../data/portfolio";
import { ANALYTICS_CONSENT_EVENT } from "../lib/analytics";

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer-inner">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>Designed around evidence, built with care.</p>
        <div className="footer-links">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT))}
          >
            Privacy settings
          </button>
          <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
