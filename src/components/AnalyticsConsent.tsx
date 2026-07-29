import { useEffect, useState } from "react";
import {
  ANALYTICS_CONSENT_EVENT,
  disableAnalytics,
  enableAnalytics,
  readAnalyticsConsent,
  saveAnalyticsConsent,
  trackEvent,
  type AnalyticsConsent,
} from "../lib/analytics";

export function AnalyticsConsentBanner() {
  const [consent, setConsent] = useState<AnalyticsConsent | null>(() => readAnalyticsConsent());
  const [isOpen, setIsOpen] = useState(() => consent === null);

  useEffect(() => {
    if (consent === "accepted") enableAnalytics();
  }, [consent]);

  useEffect(() => {
    const openSettings = () => setIsOpen(true);
    window.addEventListener(ANALYTICS_CONSENT_EVENT, openSettings);
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, openSettings);
  }, []);

  useEffect(() => {
    if (consent !== "accepted") return;

    const trackPortfolioAction = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const projectButton = target.closest<HTMLElement>("[data-analytics-project]");
      const link = target.closest<HTMLAnchorElement>("a[href]");

      if (projectButton?.dataset.analyticsProject) {
        trackEvent("select_content", {
          content_type: "case_study",
          item_id: projectButton.dataset.analyticsProject,
        });
        return;
      }

      if (!link) return;
      if (link.href.includes("/documents/") && link.href.endsWith(".pdf")) {
        trackEvent("file_download", {
          file_name: link.href.split("/").at(-1) ?? "CV.pdf",
          link_url: link.href,
        });
      } else if (link.protocol === "mailto:" || link.protocol === "tel:") {
        trackEvent("contact_click", {
          method: link.protocol === "mailto:" ? "email" : "phone",
        });
      }
    };

    document.addEventListener("click", trackPortfolioAction);
    return () => document.removeEventListener("click", trackPortfolioAction);
  }, [consent]);

  const choose = (nextConsent: AnalyticsConsent) => {
    const wasAccepted = consent === "accepted";
    saveAnalyticsConsent(nextConsent);
    setConsent(nextConsent);
    setIsOpen(false);

    if (nextConsent === "accepted") {
      enableAnalytics();
    } else {
      disableAnalytics();
      if (wasAccepted) window.location.reload();
    }
  };

  if (!isOpen) return null;

  return (
    <aside
      className="analytics-consent"
      role="dialog"
      aria-modal="false"
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-description"
    >
      <p className="analytics-consent__eyebrow">A small measurement question</p>
      <h2 id="analytics-consent-title">May I count your visit?</h2>
      <p id="analytics-consent-description">
        I use Google Analytics to understand how this portfolio is used. If you
        accept, Google may process device and usage data. No advertising features
        are enabled.{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
          Google’s privacy policy
        </a>
        .
      </p>
      <div className="analytics-consent__actions">
        <button type="button" className="analytics-consent__decline" onClick={() => choose("declined")}>
          Only necessary
        </button>
        <button type="button" className="analytics-consent__accept" onClick={() => choose("accepted")}>
          Accept analytics
        </button>
      </div>
    </aside>
  );
}

