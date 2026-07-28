import { Check, Copy, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { site } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="contact section-pad" aria-labelledby="contact-title">
      <div className="page-shell">
        <Reveal>
          <p className="section-index">06 / Contact</p>
          <p className="contact-kicker">Have a complex problem worth making tangible?</p>
          <h2 id="contact-title">Let’s make it <span>tangible.</span></h2>
        </Reveal>
        <Reveal className="contact-actions">
          <a className="email-link" href={`mailto:${site.email}`}>
            <Mail aria-hidden="true" /> {site.email}
          </a>
          <button className="copy-button" type="button" onClick={copyEmail} aria-live="polite">
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied ? "Copied" : "Copy email"}
          </button>
          <a className="phone-link" href={`tel:${site.phone.replaceAll(" ", "")}`}><Phone size={17} aria-hidden="true" />{site.phone}</a>
        </Reveal>
      </div>
    </section>
  );
}
