
import type { Metadata } from "next";
import PortraitStudies from "@/app/projects/portrait-studies/page";
import en from "@/app/content/en";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const title =
  "Portrait Studies | Editorial Portrait Photography";

const description =
  "Portrait Studies is an editorial portrait photography series by ONERABBIT exploring identity, gesture, light and visual presence.";

export const metadata: Metadata = {
  title,

  description,

  alternates: {
    canonical: "/en/projects/portrait-studies",
    languages: {
      "es": "/projects/portrait-studies",
      "en": "/en/projects/portrait-studies",
      "x-default": "/projects/portrait-studies",
    },
  },

  openGraph: {
    title: `${title} | ONERABBIT`,
    description,
    url: "/en/projects/portrait-studies",
    siteName: "ONERABBIT",
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_ES"],
    images: [
      {
        url: "/images/ALBA_27_10_2301356.jpg",
        alt: "Portrait Studies editorial portrait photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | ONERABBIT`,
    description,
    images: ["/images/ALBA_27_10_2301356.jpg"],
  },
};

export default function EnglishPortraitStudies() {
  return <PortraitStudies content={en} isEnglish />;
}
