
import type { Metadata } from "next";
import BodyLanguage from "@/app/projects/body-language/page";
import en from "@/app/content/en";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const title =
  "Body Language | Editorial & Fashion Photography";

const description =
  "Body Language is an editorial fashion photography series by ONERABBIT exploring movement, gesture and human expression.";

export const metadata: Metadata = {
  title,

  description,

  alternates: {
    canonical: "/en/projects/body-language",
    languages: {
      "es": "/projects/body-language",
      "en": "/en/projects/body-language",
      "x-default": "/projects/body-language",
    },
  },

  openGraph: {
    title: `${title} | ONERABBIT`,
    description,
    url: "/en/projects/body-language",
    siteName: "ONERABBIT",
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_ES"],
    images: [
      {
        url: "/images/HECTOR_10_9_2300501.jpg",
        width: 1200,
        height: 1500,
        alt: "Body Language editorial fashion photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | ONERABBIT`,
    description,
    images: ["/images/HECTOR_10_9_2300501.jpg"],
  },
};

export default function EnglishBodyLanguage() {
  return <BodyLanguage content={en} isEnglish />;
}
