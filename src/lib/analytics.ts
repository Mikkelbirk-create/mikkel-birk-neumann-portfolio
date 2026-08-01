export const GA_MEASUREMENT_ID = "G-HC1VZJ90CM";
export const ANALYTICS_CONSENT_EVENT = "mbn:analytics-consent";

const CONSENT_STORAGE_KEY = "mbn-analytics-consent-v1";

export type AnalyticsConsent = "accepted" | "declined";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    mbnAnalyticsEnabled?: boolean;
  }
}

function isPublishedSite() {
  return !["localhost", "127.0.0.1"].includes(window.location.hostname);
}

export function readAnalyticsConsent(): AnalyticsConsent | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

export function saveAnalyticsConsent(value: AnalyticsConsent) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Consent still applies for this page if storage is unavailable.
  }
}

export function enableAnalytics() {
  if (!isPublishedSite() || window.mbnAnalyticsEnabled) return;

  window.mbnAnalyticsEnabled = true;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = window.gtag ?? function gtag() {
    // Google gtag.js expects the native arguments object in its command queue.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    send_page_view: false,
  });

  if (!document.querySelector(`script[data-google-analytics="${GA_MEASUREMENT_ID}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    script.dataset.googleAnalytics = GA_MEASUREMENT_ID;
    script.addEventListener(
      "load",
      () => {
        window.gtag?.("event", "page_view", {
          page_title: document.title,
          page_location: window.location.href,
          page_path: `${window.location.pathname}${window.location.search}`,
        });
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => {
        window.mbnAnalyticsEnabled = false;
      },
      { once: true },
    );
    document.head.append(script);
  }
}

export function disableAnalytics() {
  window.mbnAnalyticsEnabled = false;
  window.gtag?.("consent", "update", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  document
    .querySelector(`script[data-google-analytics="${GA_MEASUREMENT_ID}"]`)
    ?.remove();

  document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))
    .forEach((name) => {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    });
}

export function trackEvent(name: string, parameters: Record<string, string>) {
  if (!window.mbnAnalyticsEnabled) return;
  window.gtag?.("event", name, parameters);
}
