
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const GA_ID = "G-MR6CFZF1MJ";
const STORAGE_KEY = "onerabbit-cookie-consent-v1";
const CONSENT_DURATION = 180 * 24 * 60 * 60 * 1000;

type Consent = "accepted" | "rejected";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-MR6CFZF1MJ"?: boolean;
};

function enableAnalytics() {
  const w = window as AnalyticsWindow;

  w["ga-disable-G-MR6CFZF1MJ"] = false;

  if (document.getElementById("onerabbit-analytics")) {
    return;
  }

  w.dataLayer = w.dataLayer || [];

  w.gtag = function () {
    w.dataLayer!.push(arguments);
  };

  w.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  w.gtag("js", new Date());

  w.gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");

  script.id = "onerabbit-analytics";
  script.async = true;
  script.src =
    `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

  document.head.appendChild(script);
}

function disableAnalytics() {
  const w = window as AnalyticsWindow;

  w["ga-disable-G-MR6CFZF1MJ"] = true;

  const cookies = document.cookie.split(";");

  const domains = [
    "",
    window.location.hostname,
    ".onerabbit.studio",
    "onerabbit.studio",
  ];

  cookies.forEach((cookie) => {
    const name = cookie.split("=")[0].trim();

    if (name === "_ga" || name.startsWith("_ga_")) {
      domains.forEach((domain) => {
        document.cookie =
          `${name}=; Max-Age=0; Path=/` +
          (domain ? `; Domain=${domain}` : "");
      });
    }
  });
}

export default function CookieConsent() {
  const pathname = usePathname();

  const [visible, setVisible] = useState(false);

  const isEnglish =
    pathname === "/en" ||
    pathname?.startsWith("/en/");

  const isAdmin =
    pathname === "/admin" ||
    pathname?.startsWith("/admin/");

  useEffect(() => {
    if (isAdmin) {
      disableAnalytics();
      setVisible(false);
      return;
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const data = JSON.parse(saved);

        const valid =
          (data.consent === "accepted" ||
            data.consent === "rejected") &&
          typeof data.expires === "number" &&
          Date.now() < data.expires;

        if (valid) {
          if (data.consent === "accepted") {
            enableAnalytics();
          } else {
            disableAnalytics();
          }

          setVisible(false);
          return;
        }
      }
    } catch {
      // Si no se puede recuperar la elección,
      // Analytics permanece desactivado.
    }

    disableAnalytics();
    setVisible(true);
  }, [isAdmin]);

  useEffect(() => {
    function openPreferences() {
      if (!isAdmin) {
        setVisible(true);
      }
    }

    window.addEventListener(
      "onerabbit-cookie-settings",
      openPreferences
    );

    return () => {
      window.removeEventListener(
        "onerabbit-cookie-settings",
        openPreferences
      );
    };
  }, [isAdmin]);

  function saveConsent(consent: Consent) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          consent,
          expires: Date.now() + CONSENT_DURATION,
        })
      );
    } catch {
      // La elección sigue siendo válida
      // durante la visita actual.
    }

    if (consent === "accepted") {
      enableAnalytics();
    } else {
      disableAnalytics();
    }

    setVisible(false);
  }

  if (!visible || isAdmin) {
    return null;
  }

  return (
    <aside
      className="cookieConsent"
      aria-labelledby="cookieConsentTitle"
    >
      <div className="cookieConsentTop">
        <span>ONERABBIT</span>

        <span>
          {isEnglish ? "PRIVACY / 01" : "PRIVACIDAD / 01"}
        </span>
      </div>

      <h2 id="cookieConsentTitle">
        {isEnglish
          ? "Your privacy matters."
          : "Tu privacidad importa."}
      </h2>

      <p>
        {isEnglish
          ? "We use optional Google Analytics cookies to understand how visitors use our portfolio. You can accept or reject them and change your preferences at any time."
          : "Utilizamos cookies opcionales de Google Analytics para conocer cómo se visita nuestro portfolio. Puedes aceptarlas o rechazarlas y modificar tus preferencias en cualquier momento."}
      </p>

      <div className="cookieConsentActions">
        <a
  className="cookieConsentInfo"
  href={
    isEnglish
      ? "/en/privacy#cookies"
      : "/privacidad#cookies"
  }
  target="_blank"
  rel="noopener noreferrer"
>
  {isEnglish
    ? "More information"
    : "Más información"}
</a>
        <button
          type="button"
          onClick={() => saveConsent("rejected")}
        >
          {isEnglish ? "REJECT" : "RECHAZAR"}
        </button>

        <button
          type="button"
          onClick={() => saveConsent("accepted")}
        >
          {isEnglish ? "ACCEPT" : "ACEPTAR"}
        </button>
      </div>
    </aside>
  );
}
