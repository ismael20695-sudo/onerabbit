
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.onerabbit.studio";

  const projects = [
    "portrait-studies",
    "body-language",
    "objects-performance",
    "selected-faces",
    "motorsport",
  ];

  const pages = [
    {
      es: `${baseUrl}/`,
      en: `${baseUrl}/en`,
    },

    ...projects.map((project) => ({
      es: `${baseUrl}/projects/${project}`,
      en: `${baseUrl}/en/projects/${project}`,
    })),
  ];

  return pages.flatMap(({ es, en }) => {
    const alternates = {
      languages: {
        "es": es,
        "en": en,
        "x-default": es,
      },
    };

    return [
      {
        url: es,
        alternates,
      },
      {
        url: en,
        alternates,
      },
    ];
  });
}
