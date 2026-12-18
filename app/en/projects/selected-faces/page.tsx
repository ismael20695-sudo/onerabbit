
import type { Metadata } from "next";
import SelectedFaces from "@/app/projects/selected-faces/page";
import en from "@/app/content/en";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const title =
  "Selected Faces | Fashion & Portrait Photography";

const description =
  "Selected Faces is a fashion and portrait photography series by ONERABBIT exploring identity, gesture and visual presence.";

export const metadata: Metadata = {
  title,

  description,

  alternates: {
    canonical: "/en/projects/selected-faces",
    languages: {
      "es": "/projects/selected-faces",
      "en": "/en/projects/selected-faces",
      "x-default": "/projects/selected-faces",
    },
  },

  openGraph: {
    title: `${title} | ONERABBIT`,
    description,
    url: "/en/projects/selected-faces",
    siteName: "ONERABBIT",
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_ES"],
    images: [
      {
        url: "/images/ENCINA_11_04_2200401_1.jpg",
        alt: "Selected Faces fashion and portrait photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | ONERABBIT`,
    description,
    images: ["/images/ENCINA_11_04_2200401_1.jpg"],
  },
};

export default function EnglishSelectedFaces() {
  return <SelectedFaces content={en} isEnglish />;
}
