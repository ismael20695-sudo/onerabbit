import Image from "next/image";
import NextProject from "@/app/components/NextProject";
import type { Metadata } from "next";
import { readProject } from "@/app/lib/projectStorage";
import type { CSSProperties } from "react";

import { ProjectStructuredData } from "@/app/components/StructuredData";

import es from "@/app/content/es";
import Header from "@/app/components/Header";
import ProjectInfo from "@/app/components/ProjectInfo";
import ProjectReveal from "@/app/components/animations/ProjectReveal";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type ObjectsPerformanceContent = typeof es;

type ObjectsImagePlacement = {
  src: string;
  positionX: number;
  positionY: number;
  scale: number;
};

async function getObjectsPerformanceData() {
  try {
    const data = await readProject<{
      hero?: unknown;
      photos?: unknown[];
    }>("objects-performance");

    const normalize = (
      value: unknown
    ): ObjectsImagePlacement => {
      if (
        value &&
        typeof value === "object"
      ) {
        const image =
          value as Partial<ObjectsImagePlacement>;

        return {
          src:
            typeof image.src === "string"
              ? image.src
              : "",

          positionX:
            typeof image.positionX === "number"
              ? image.positionX
              : 50,

          positionY:
            typeof image.positionY === "number"
              ? image.positionY
              : 50,

          scale:
            typeof image.scale === "number"
              ? image.scale
              : 1,
        };
      }

      return {
        src: "",
        positionX: 50,
        positionY: 50,
        scale: 1,
      };
    };

    const photos =
      Array.isArray(data.photos)
        ? data.photos.map(normalize)
        : [];

    const hero = normalize(
      data.hero
    );

    if (!hero.src) {
      hero.src =
        "/images/2_Adizero.jpg";
    }

    return {
      hero,

      photos: Array.from(
        {
          length: 8,
        },
        (_, index) =>
          photos[index] ??
          normalize(null)
      ),
    };
  } catch (error) {
    console.error("No se pudieron leer los datos de Objects & Performance:", error);
    throw error;
  }
}

export const metadata: Metadata = {
  title:
    "Objects & Performance",

  description:
    "Objects & Performance explores material, form and performance through product and still life photography by ONERABBIT.",

  alternates: {
    canonical:
      "/projects/objects-performance",

    languages: {
      "es-ES":
        "/projects/objects-performance",

      "en-US":
        "/en/projects/objects-performance",
    },
  },

  openGraph: {
    title:
      "Objects & Performance — ONERABBIT",

    description:
      "Objects & Performance explores material, form and performance through product and still life photography by ONERABBIT.",

    url:
      "/projects/objects-performance",

    siteName:
      "ONERABBIT",

    type:
      "website",

    locale:
      "es_ES",

    alternateLocale: [
      "en_US",
    ],

    images: [
      {
        url:
          "/images/2_Adizero.jpg",

        width: 1200,
        height: 1200,

        alt:
          "Objects & Performance photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card:
      "summary_large_image",

    title:
      "Objects & Performance — ONERABBIT",

    description:
      "Objects & Performance explores material, form and performance through product and still life photography by ONERABBIT.",

    images: [
      "/images/2_Adizero.jpg",
    ],
  },
};

export default async function ObjectsPerformance({
  content = es,
  isEnglish = false,
}: {
  content?: ObjectsPerformanceContent;
  isEnglish?: boolean;
}) {
  const objectsData =
    await getObjectsPerformanceData();

  return (
    <main className="projectPage">

      <ProjectStructuredData
        name="Objects & Performance"
        description="Objects & Performance explores material, form and performance through product and still life photography by ONERABBIT."
        url={
          isEnglish
            ? "https://www.onerabbit.studio/en/projects/objects-performance"
            : "https://www.onerabbit.studio/projects/objects-performance"
        }
        image="https://www.onerabbit.studio/images/2_Adizero.jpg"
        inLanguage={
          isEnglish
            ? "en"
            : "es"
        }
      />

      <Header
        content={content}
      />

      {/* =====================================================
          INTRO
          ===================================================== */}

      <ProjectReveal
        delay={0.35}
      >
        <section
          className="
            projectIntro
            objectsIntro
          "
        >

          <span>
            {
              content.work.objects.number.split(
                " / "
              )[0]
            }
          </span>

          <div>

            <p>
              {
                content.work.objects
                  .project
                  .introCategory
              }
            </p>

            <h1>
              {
                content.work.objects
                  .title[0]
              }

              <br />

              {
                content.work.objects
                  .title[1]
              }
            </h1>

          </div>

          <span>
            {
              content.work.objects
                .year
            }
          </span>

        </section>
      </ProjectReveal>

      {/* =====================================================
          HERO
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            projectHero
            objectsHero
          "
        >

          <div
            className="objectsHeroImageAdjust"
            style={
              {
                "--objects-image-position":
                  `${objectsData.hero.positionX}% ${objectsData.hero.positionY}%`,

                "--objects-image-scale":
                  objectsData.hero.scale,
              } as CSSProperties
            }
          >

            <Image
              src={
                objectsData.hero.src
              }

              alt={
                content.work.objects
                  .project.imageAlt
              }

              fill

              priority

              sizes="100vw"

              className="projectHeroImage"

              style={{
                objectPosition:
                  `${objectsData.hero.positionX}% ${objectsData.hero.positionY}%`,

                transform:
                  `scale(${objectsData.hero.scale})`,

                transformOrigin:
                  "center center",
              }}
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          STATEMENT
          ===================================================== */}

      <ProjectReveal
        delay={0.45}
      >
        <section
          className="
            projectStatement
            objectsStatement
          "
        >

          <p>
            {
              content.work.objects
                .project
                .statement[0]
            }

            <br />

            {
              content.work.objects
                .project
                .statement[1]
            }
          </p>

        </section>
      </ProjectReveal>

      {/* =====================================================
          INFO
          ===================================================== */}

      <ProjectInfo
        client={
          content.work.objects
            .project.client
        }

        category={
          content.work.objects
            .project
            .infoCategory
        }

        year={
          content.work.objects
            .year
        }

        location={
          content.work.objects
            .project.location
        }
      />

      {/* =====================================================
          FOTO 01 / FOTO 02
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            objectsOpening
          "
        >

          <div
            className="
              objectsOpeningLarge
            "
          >

            <Image
              src={
                objectsData.photos[0].src
              }

              alt="Birkenstock still life"

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                58vw
              "

              style={{
                objectPosition:
                  `${objectsData.photos[0].positionX}% ${objectsData.photos[0].positionY}%`,

                transform:
                  `scale(${objectsData.photos[0].scale})`,
              }}
            />

          </div>

          <div
            className="
              objectsOpeningSmall
            "
          >

            <Image
              src={
                objectsData.photos[1].src
              }

              alt="Product still life"

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                32vw
              "

              style={{
                objectPosition:
                  `${objectsData.photos[1].positionX}% ${objectsData.photos[1].positionY}%`,

                transform:
                  `scale(${objectsData.photos[1].scale})`,
              }}
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          FOTO 03
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            objectsTechnical
          "
        >

          <div
            className="
              objectsTechnicalFrame
            "
          >

            <Image
              src={
                objectsData.photos[2].src
              }

              alt="Adizero"

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                72vw
              "

              style={{
                objectPosition:
                  `${objectsData.photos[2].positionX}% ${objectsData.photos[2].positionY}%`,

                transform:
                  `scale(${objectsData.photos[2].scale})`,
              }}
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          FOTO 04 / FOTO 05
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            objectsContrastPair
          "
        >

          <div
            className="
              objectsContrastTall
            "
          >

            <Image
              src={
                objectsData.photos[3].src
              }

              alt="Sneaker product study"

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                48vw
              "

              style={{
                objectPosition:
                  `${objectsData.photos[3].positionX}% ${objectsData.photos[3].positionY}%`,

                transform:
                  `scale(${objectsData.photos[3].scale})`,
              }}
            />

          </div>

          <div
            className="
              objectsContrastSquare
            "
          >

            <Image
              src={
                objectsData.photos[4].src
              }

              alt="Fragrance still life"

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                36vw
              "

              style={{
                objectPosition:
                  `${objectsData.photos[4].positionX}% ${objectsData.photos[4].positionY}%`,

                transform:
                  `scale(${objectsData.photos[4].scale})`,
              }}
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          FOTO 06
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            objectsCampaign
          "
        >

          <div
            className="
              objectsCampaignFrame
            "
          >

            <Image
              src={
                objectsData.photos[5].src
              }

              alt="Canada Goose campaign"

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                68vw
              "

              style={{
                objectPosition:
                  `${objectsData.photos[5].positionX}% ${objectsData.photos[5].positionY}%`,

                transform:
                  `scale(${objectsData.photos[5].scale})`,
              }}
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          FOTO 07 / FOTO 08
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            objectsCampaignPair
          "
        >

          <div
            className="
              objectsCampaignPortrait
            "
          >

            <Image
              src={
                objectsData.photos[6].src
              }

              alt="Canada Goose campaign portrait"

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                42vw
              "

              style={{
                objectPosition:
                  `${objectsData.photos[6].positionX}% ${objectsData.photos[6].positionY}%`,

                transform:
                  `scale(${objectsData.photos[6].scale})`,
              }}
            />

          </div>

          <div
            className="
              objectsGraphic
            "
          >

            <Image
              src={
                objectsData.photos[7].src
              }

              alt="North Face and Bialetti still life"

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                42vw
              "

              style={{
                objectPosition:
                  `${objectsData.photos[7].positionX}% ${objectsData.photos[7].positionY}%`,

                transform:
                  `scale(${objectsData.photos[7].scale})`,
              }}
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          NEXT PROJECT
          ===================================================== */}

      <NextProject
        number={
          content.work.objects
            .project.nextNumber
        }

        title={
          content.work.objects
            .project.nextTitle
        }

        category={
          content.work.objects
            .project.nextCategory
        }

        href={
          isEnglish
            ? "/en/projects/selected-faces"
            : "/projects/selected-faces"
        }

        image="/images/ENCINA_11_04_2200401_1.jpg"

        layoutId="faces-image"
      />

    </main>
  );
}