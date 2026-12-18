
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  const isEnglish =
    pathname === "/en" ||
    pathname?.startsWith("/en/");

  function openCookieSettings() {
    window.dispatchEvent(
      new Event("onerabbit-cookie-settings")
    );
  }

  return (
    <footer className="footer">

      <div className="footerLogo">
        <img
          src="/ISOTIPO-02.svg"
          alt="ONERABBIT"
        />
      </div>

      <div className="footerMain">

        <img
          src="/ISOTIPO-02.svg"
          alt="ONERABBIT"
          className="footerBrand"
        />

        <div className="footerDescription">
          <p>
            Photography
            <br />
            Visual Culture
            <br />
            Editorial
          </p>
        </div>

      </div>

      <div className="footerBottom">

        <span>
          © 2026 ONERABBIT
        </span>

        <Link
          href={isEnglish ? "/en/privacy" : "/privacidad"}
        >
          {isEnglish ? "PRIVACY" : "PRIVACIDAD"}
        </Link>

        <button
          type="button"
          className="footerCookieSettings"
          onClick={openCookieSettings}
        >
          {isEnglish
            ? "COOKIE SETTINGS"
            : "CONFIGURACIÓN DE COOKIES"}
        </button>

        <Link href={isEnglish ? "/en#contact" : "/#contact"}>
          {isEnglish ? "CONTACT ↗" : "CONTACTO ↗"}
        </Link>

      </div>

    </footer>
  );
}
