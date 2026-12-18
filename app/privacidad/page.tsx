
import type { Metadata } from "next";
import LegalContent from "../components/privacy/LegalContent";

export const metadata: Metadata = {
  title: "Privacidad y condiciones de uso",

  description:
    "Aviso legal, política de privacidad y política de cookies de ONERABBIT.",

  alternates: {
    canonical: "/privacidad",
    languages: {
      es: "/privacidad",
      en: "/en/privacy",
      "x-default": "/privacidad",
    },
  },

  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  return <LegalContent lang="es" />;
}
