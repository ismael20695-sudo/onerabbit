
const STORAGE_KEY = "onerabbit-cookie-consent-v1";

function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;

  const pathname = window.location.pathname;

  if (
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  ) {
    return false;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return false;

    const data = JSON.parse(saved);

    return (
      data.consent === "accepted" &&
      typeof data.expires === "number" &&
      Date.now() < data.expires
    );
  } catch {
    return false;
  }
}

export function trackEvent(
  eventName: string,
  parameters?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  if (!hasAnalyticsConsent()) return;

  if (typeof window.gtag !== "function") return;

  window.gtag("event", eventName, parameters);
}
