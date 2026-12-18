
import type { Metadata } from "next";
import ObjectsPerformance from "@/app/projects/objects-performance/page";
import en from "@/app/content/en";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const title =
  "Objects & Performance | Product & Commercial Photography";

const description =
  "Objects & Performance is a product and still life photography series by ONERABBIT exploring material, form and performance through an editorial perspective.";

export const metadata: Metadata = {
  title,

  description,

  alternates: {
    canonical: "/en/projects/objects-performance",
    languages: {
      "es": "/projects/objects-performance",
      "en": "/en/projects/objects-performance",
      "x-default": "/projects/objects-performance",
    },
  },

  openGraph: {
    title: `${title} | ONERABBIT`,
    description,
    url: "/en/projects/objects-performance",
    siteName: "ONERABBIT",
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_ES"],
    images: [
      {
        url: "/images/2_Adizero.jpg",
        width: 1200,
        height: 1200,
        alt: "Objects & Performance product photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | ONERABBIT`,
    description,
    images: ["/images/2_Adizero.jpg"],
  },
};

export default function EnglishObjectsPerformance() {
  return <ObjectsPerformance content={en} isEnglish />;
}
