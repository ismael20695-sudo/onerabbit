
import type { Metadata } from "next";
import LegalContent from "../../components/privacy/LegalContent";

export const metadata: Metadata = {
  title: "Privacy and Terms of Use",

  description:
    "ONERABBIT legal notice, privacy policy and cookie policy.",

  alternates: {
    canonical: "/en/privacy",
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
  return <LegalContent lang="en" />;
}
