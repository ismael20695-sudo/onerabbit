
import type { Metadata } from "next";
import Home from "../page";
import en from "../content/en";

const title =
  "ONERABBIT | Editorial, Fashion & Commercial Photography";

const description =
  "Independent photography studio specialising in editorial, fashion, portrait, product and motorsport photography for brands, agencies and creative projects.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: "/en",
    languages: {
      "es": "/",
      "en": "/en",
      "x-default": "/",
    },
  },

  openGraph: {
    title,
    description,
    url: "/en",
    siteName: "ONERABBIT",
    locale: "en_US",
    alternateLocale: ["es_ES"],
    type: "website",
    images: [
      {
        url: "/opengraph-image.jpg",
        alt: "ONERABBIT Photography Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.jpg"],
  },
};

export default function EnglishHome() {
  return <Home content={en} isEnglish />;
}
