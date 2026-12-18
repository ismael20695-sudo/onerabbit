
import type { Metadata } from "next";
import Motorsport from "@/app/projects/motorsport/page";
import en from "@/app/content/en";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const title =
  "Motorsport | Racing & Automotive Photography";

const description =
  "Motorsport is a racing and automotive photography series by ONERABBIT exploring speed, machinery and human presence through action and documentary imagery.";

export const metadata: Metadata = {
  title,

  description,

  alternates: {
    canonical: "/en/projects/motorsport",
    languages: {
      "es": "/projects/motorsport",
      "en": "/en/projects/motorsport",
      "x-default": "/projects/motorsport",
    },
  },

  openGraph: {
    title: `${title} | ONERABBIT`,
    description,
    url: "/en/projects/motorsport",
    siteName: "ONERABBIT",
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_ES"],
    images: [
      {
        url: "/images/MOTORSPORT-HERO.jpg",
        alt: "Motorsport racing and automotive photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | ONERABBIT`,
    description,
    images: ["/images/MOTORSPORT-HERO.jpg"],
  },
};

export default function EnglishMotorsport() {
  return <Motorsport content={en} isEnglish />;
}
