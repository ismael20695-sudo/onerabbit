import Image from "next/image";
import NextProject from "@/app/components/NextProject";
import type { Metadata } from "next";
import { readProject } from "@/app/lib/projectStorage";
import type { CSSProperties } from "react";

import { ProjectStructuredData } from "@/app/components/StructuredData";

import es from "@/app/content/es";
import Header from "@/app/components/Header";
import ProjectInfo from "@/app/components/ProjectInfo";
import SharedImage from "@/app/components/animations/SharedImage";
import ProjectReveal from "@/app/components/animations/ProjectReveal";

type BodyLanguageContent = typeof es;

type BodyImagePlacement = {
  src: string;
  positionX: number;
  positionY: number;
  scale: number;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getBodyLanguageData() {
  try {
    const data = await readProject<{
      hero?: unknown;
      photos?: unknown[];
    }>("body-language");

    const normalize = (
      value: unknown
    ): BodyImagePlacement => {
      if (
        value &&
        typeof value === "object"
      ) {
        const image =
          value as Partial<BodyImagePlacement>;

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
        "/images/HECTOR_10_9_2300501.jpg";
    }

    return {
      hero,

      photos: Array.from(
        {
          length: 12,
        },
        (_, index) =>
          photos[index] ??
          normalize(null)
      ),
    };
  } catch (error) {
    console.error(
      "No se pudo leer Body Language:",
      error
    );

    throw error;
  }
}

export const metadata: Metadata = {
  title:
    "Body Language",

  description:
    "Body Language explores movement, gesture and human expression through independent photography by ONERABBIT.",

  alternates: {
    canonical:
      "/projects/body-language",

    languages: {
      "es-ES":
        "/projects/body-language",

      "en-US":
        "/en/projects/body-language",
    },
  },

  openGraph: {
    title:
      "Body Language — ONERABBIT",

    description:
      "Body Language explores movement, gesture and human expression through independent photography by ONERABBIT.",

    url:
      "/projects/body-language",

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
          "/images/HECTOR_10_9_2300501.jpg",

        width: 1200,
        height: 1500,

        alt:
          "Body Language photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card:
      "summary_large_image",

    title:
      "Body Language — ONERABBIT",

    description:
      "Body Language explores movement, gesture and human expression through independent photography by ONERABBIT.",

    images: [
      "/images/HECTOR_10_9_2300501.jpg",
    ],
  },
};

export default async function BodyLanguage({
  content = es,
  isEnglish = false,
}: {
  content?: BodyLanguageContent;
  isEnglish?: boolean;
}) {
  const bodyData =
    await getBodyLanguageData();

  return (
    <main className="projectPage">

      <ProjectStructuredData
        name="Body Language"
        description="Body Language explores movement, gesture and human expression through independent photography by ONERABBIT."
        url={
          isEnglish
            ? "https://www.onerabbit.studio/en/projects/body-language"
            : "https://www.onerabbit.studio/projects/body-language"
        }
        image="https://www.onerabbit.studio/images/HECTOR_10_9_2300501.jpg"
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
            bodyIntro
          "
        >

          <span>
            {
              content.work.body.number.split(
                " / "
              )[0]
            }
          </span>

          <div>

            <p>
              {
                content.work.body
                  .project
                  .introCategory
              }
            </p>

            <h1>
              {
                content.work.body
                  .title[0]
              }

              <br />

              {
                content.work.body
                  .title[1]
              }
            </h1>

          </div>

          <span>
            {
              content.work.body.year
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
            bodyHero
          "
        >

          <div
            className="bodyHeroImageAdjust"
            style={
              {
                "--body-image-position":
                  `${bodyData.hero.positionX}% ${bodyData.hero.positionY}%`,

                "--body-image-scale":
                  bodyData.hero.scale,
              } as CSSProperties
            }
          >

            <Image
              src={
                bodyData.hero.src
              }

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              priority

              sizes="100vw"

              className="projectHeroImage"

              style={{
                objectPosition:
                  `${bodyData.hero.positionX}% ${bodyData.hero.positionY}%`,

                transform:
                  `scale(${bodyData.hero.scale})`,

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
            bodyStatement
          "
        >

          <p>
            {
              content.work.body
                .project
                .statement[0]
            }

            <br />

            {
              content.work.body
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
          content.work.body
            .project.client
        }

        category={
          content.work.body
            .project
            .infoCategory
        }

        year={
          content.work.body.year
        }

        location={
          content.work.body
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
            bodyOpeningPair
          "
        >

          <div
            className="
              bodyOpeningLarge
            "
          >

            <Image
              src={
                bodyData.photos[0].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[0].positionX}% ${bodyData.photos[0].positionY}%`,

                transform:
                  `scale(${bodyData.photos[0].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                58vw
              "
            />

          </div>

          <div
            className="
              bodyOpeningSmall
            "
          >

            <Image
              src={
                bodyData.photos[1].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[1].positionX}% ${bodyData.photos[1].positionY}%`,

                transform:
                  `scale(${bodyData.photos[1].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                34vw
              "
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
            bodySculpture
          "
        >

          <div
            className="
              bodySculptureFrame
            "
          >

            <Image
              src={
                bodyData.photos[2].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[2].positionX}% ${bodyData.photos[2].positionY}%`,

                transform:
                  `scale(${bodyData.photos[2].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                72vw
              "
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
            bodyVerticalPair
          "
        >

          <div
            className="
              bodyVerticalFrame
              bodyVerticalLeft
            "
          >

            <Image
              src={
                bodyData.photos[3].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[3].positionX}% ${bodyData.photos[3].positionY}%`,

                transform:
                  `scale(${bodyData.photos[3].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                42vw
              "
            />

          </div>

          <div
            className="
              bodyVerticalFrame
              bodyVerticalRight
            "
          >

            <Image
              src={
                bodyData.photos[4].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[4].positionX}% ${bodyData.photos[4].positionY}%`,

                transform:
                  `scale(${bodyData.photos[4].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                42vw
              "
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
            bodyFullMoment
          "
        >

          <Image
            src={
              bodyData.photos[5].src
            }

            style={{
              objectPosition:
                `${bodyData.photos[5].positionX}% ${bodyData.photos[5].positionY}%`,

              transform:
                `scale(${bodyData.photos[5].scale})`,
            }}

            alt={
              content.work.body
                .project.imageAlt
            }

            fill

            className="projectPhoto"

            sizes="100vw"
          />

        </section>
      </ProjectReveal>

      {/* =====================================================
          FOTO 07
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            bodyWideBreath
          "
        >

          <div
            className="
              bodyWideBreathFrame
            "
          >

            <Image
              src={
                bodyData.photos[6].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[6].positionX}% ${bodyData.photos[6].positionY}%`,

                transform:
                  `scale(${bodyData.photos[6].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                78vw
              "
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          FOTO 08 / FOTO 09
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            bodyInversePair
          "
        >

          <div
            className="
              bodyInverseLarge
            "
          >

            <Image
              src={
                bodyData.photos[7].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[7].positionX}% ${bodyData.photos[7].positionY}%`,

                transform:
                  `scale(${bodyData.photos[7].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                60vw
              "
            />

          </div>

          <div
            className="
              bodyInverseSmall
            "
          >

            <Image
              src={
                bodyData.photos[8].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[8].positionX}% ${bodyData.photos[8].positionY}%`,

                transform:
                  `scale(${bodyData.photos[8].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                30vw
              "
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          FOTO 10 / FOTO 11
          ===================================================== */}

      <ProjectReveal
        delay={0.25}
      >
        <section
          className="
            bodyMotionPair
          "
        >

          <div
            className="
              bodyMotionFrame
            "
          >

            <Image
              src={
                bodyData.photos[9].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[9].positionX}% ${bodyData.photos[9].positionY}%`,

                transform:
                  `scale(${bodyData.photos[9].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                46vw
              "
            />

          </div>

          <div
            className="
              bodyMotionFrame
              bodyMotionOffset
            "
          >

            <Image
              src={
                bodyData.photos[10].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[10].positionX}% ${bodyData.photos[10].positionY}%`,

                transform:
                  `scale(${bodyData.photos[10].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                46vw
              "
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          FOTO 12
          ===================================================== */}

      <ProjectReveal
        delay={0.3}
      >
        <section
          className="
            bodyClosing
          "
        >

          <div
            className="
              bodyClosingFrame
            "
          >

            <Image
              src={
                bodyData.photos[11].src
              }

              style={{
                objectPosition:
                  `${bodyData.photos[11].positionX}% ${bodyData.photos[11].positionY}%`,

                transform:
                  `scale(${bodyData.photos[11].scale})`,
              }}

              alt={
                content.work.body
                  .project.imageAlt
              }

              fill

              className="projectPhoto"

              sizes="
                (max-width: 800px)
                100vw,
                58vw
              "
            />

          </div>

        </section>
      </ProjectReveal>

      {/* =====================================================
          NEXT PROJECT
          ===================================================== */}

      <NextProject
        number={
          content.work.body
            .project.nextNumber
        }

        title={
          content.work.body
            .project.nextTitle
        }

        category={
          content.work.body
            .project.nextCategory
        }

        href={
          isEnglish
            ? "/en/projects/objects-performance"
            : "/projects/objects-performance"
        }

        image="/images/2_Adizero.jpg"

        layoutId="product-image"
      />

    </main>
  );
}