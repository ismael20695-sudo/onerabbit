
import Image from "next/image";
import NextProject from "@/app/components/NextProject";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ProjectStructuredData } from "@/app/components/StructuredData";
import { readProject } from "@/app/lib/projectStorage";

import es from "@/app/content/es";
import Header from "@/app/components/Header";
import ProjectInfo from "@/app/components/ProjectInfo";
import SharedImage from "@/app/components/animations/SharedImage";
import ProjectReveal from "@/app/components/animations/ProjectReveal";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PortraitStudiesContent = typeof es;

type ImagePlacement = {
  src: string;
  positionX: number;
  positionY: number;
  scale: number;
};

const defaultImage = (
  src = ""
): ImagePlacement => ({
  src,
  positionX: 50,
  positionY: 50,
  scale: 1,
});

const defaultProject = {
  hero: defaultImage(
    "/images/ALBA_27_10_2301356.jpg"
  ),

  photos: [
    "/images/_MG_5822.jpg",
    "/images/ALBA_27_10_2301569.jpg",
    "/images/_MG_1053.jpg",
    "/images/ANGIE_7_07_2201133_1.jpg",
    "/images/_MG_8878.jpg",
    "/images/ALBA_27_10_2301742.jpg",
    "/images/_MG_9023_1.jpg",
    "/images/_MG_9086_1.jpg",
  ].map(defaultImage),
};

function normalizeImage(
  value: unknown,
  fallback: ImagePlacement
): ImagePlacement {
  if (
    typeof value === "string" &&
    value
  ) {
    return defaultImage(value);
  }

  if (
    value &&
    typeof value === "object"
  ) {
    const image =
      value as Partial<ImagePlacement>;

    return {
      src:
        typeof image.src === "string" &&
        image.src
          ? image.src
          : fallback.src,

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

  return fallback;
}

async function getPortraitData() {
  try {
    const data =
      await readProject<{
        hero?: unknown;
        photos?: unknown[];
      }>("portrait-studies");

    const photos =
      Array.isArray(data.photos)
        ? data.photos
        : [];

    return {
      hero: normalizeImage(
        data.hero,
        defaultProject.hero
      ),

      photos: Array.from(
        { length: 8 },
        (_, index) =>
          normalizeImage(
            photos[index],
            defaultProject.photos[index]
          )
      ),
    };
  } catch (error) {
    console.error(
      "PORTRAIT STUDIES STORAGE ERROR:",
      error
    );

    return defaultProject;
  }
}

function imageStyle(
  image: ImagePlacement
): CSSProperties {
  return {
    objectPosition:
      `${image.positionX}% ${image.positionY}%`,

    transform:
      `scale(${image.scale})`,

    transformOrigin:
      "center center",
  };
}

export const metadata: Metadata = {
  title: "Portrait Studies",

  description:
    "Portrait Studies explores identity, gesture, light and visual presence through editorial portrait photography by ONERABBIT.",

  alternates: {
    canonical: "/projects/portrait-studies",
    languages: {
      "es-ES": "/projects/portrait-studies",
      "en-US": "/en/projects/portrait-studies",
    },
  },

  openGraph: {
    title: "Portrait Studies — ONERABBIT",
    description:
      "Portrait Studies explores identity, gesture, light and visual presence through editorial portrait photography by ONERABBIT.",
    url: "/projects/portrait-studies",
    siteName: "ONERABBIT",
    type: "website",
    locale: "es_ES",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/images/ALBA_27_10_2301356.jpg",
        width: 1200,
        height: 1500,
        alt: "Portrait Studies photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Portrait Studies — ONERABBIT",
    description:
      "Portrait Studies explores identity, gesture, light and visual presence through editorial portrait photography by ONERABBIT.",
    images: ["/images/ALBA_27_10_2301356.jpg"],
  },
};

export default async function PortraitStudies({
  content = es,
  isEnglish = false,
}: {
  content?: PortraitStudiesContent;
  isEnglish?: boolean;
}) {
  const portraitData =
    await getPortraitData();

  const photos =
    portraitData.photos;

  return (
    <main className="projectPage">
      <ProjectStructuredData
        name="Portrait Studies"
        description="Portrait Studies explores identity, gesture, light and visual presence through editorial portrait photography by ONERABBIT."
        url={
          isEnglish
            ? "https://www.onerabbit.studio/en/projects/portrait-studies"
            : "https://www.onerabbit.studio/projects/portrait-studies"
        }
        image="https://www.onerabbit.studio/images/ALBA_27_10_2301356.jpg"
        inLanguage={isEnglish ? "en" : "es"}
      />

      <Header content={content} />

      <ProjectReveal delay={0.35}>
        <section className="projectIntro portraitIntro">
          <span>
            {content.work.portrait.number.split(" / ")[0]}
          </span>

          <div>
            <p>
              {content.work.portrait.project.introCategory}
            </p>

            <h1>
              {content.work.portrait.title[0]}
              <br />
              {content.work.portrait.title[1]}
            </h1>
          </div>

          <span>
            {content.work.portrait.year}
          </span>
        </section>
      </ProjectReveal>

      {/* HERO */}

      <section
        className="projectHero portraitHero"
        style={
          {
            "--portrait-hero-position":
              `${portraitData.hero.positionX}% ${portraitData.hero.positionY}%`,

            "--portrait-hero-scale":
              portraitData.hero.scale,

            overflow: "hidden",
          } as CSSProperties
        }
      >
        <style>{`
          .projectPage .portraitHero img {
            object-position:
              var(--portrait-hero-position, 50% 50%) !important;

            scale:
              var(--portrait-hero-scale, 1);

            transform-origin:
              center center;
          }
        `}</style>

        <SharedImage
          layoutId="portrait-image"
          src={portraitData.hero.src}
          alt={content.work.portrait.project.imageAlt}
          className="projectHeroImage"
        />
      </section>

      {/* STATEMENT */}

      <ProjectReveal delay={0.45}>
        <section className="projectStatement portraitStatement">
          <p>
            {content.work.portrait.project.statement[0]}
            <br />
            {content.work.portrait.project.statement[1]}
          </p>
        </section>
      </ProjectReveal>

      <ProjectInfo
        client={content.work.portrait.project.client}
        category={content.work.portrait.project.infoCategory}
        year={content.work.portrait.year}
        location={content.work.portrait.project.location}
      />

      {/* FOTO 01 / FOTO 02 */}

      <ProjectReveal delay={0.25}>
        <section className="portraitOpening">
          <div className="portraitOpeningLarge">
            <Image
              src={photos[0].src}
              alt={content.work.portrait.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 56vw"
              style={imageStyle(photos[0])}
            />
          </div>

          <div className="portraitOpeningSmall">
            <Image
              src={photos[1].src}
              alt={content.work.portrait.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 32vw"
              style={imageStyle(photos[1])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* FOTO 03 */}

      <ProjectReveal delay={0.25}>
        <section className="portraitQuiet">
          <div className="portraitQuietFrame">
            <Image
              src={photos[2].src}
              alt={content.work.portrait.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 72vw"
              style={imageStyle(photos[2])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* FOTO 04 / FOTO 05 */}

      <ProjectReveal delay={0.25}>
        <section className="portraitShadowPair">
          <div className="portraitShadowLeft">
            <Image
              src={photos[3].src}
              alt={content.work.portrait.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 44vw"
              style={imageStyle(photos[3])}
            />
          </div>

          <div className="portraitShadowRight">
            <Image
              src={photos[4].src}
              alt={content.work.portrait.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 38vw"
              style={imageStyle(photos[4])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* FOTO 06 */}

      <ProjectReveal delay={0.25}>
        <section className="portraitColorMoment">
          <div className="portraitColorFrame">
            <Image
              src={photos[5].src}
              alt={content.work.portrait.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 62vw"
              style={imageStyle(photos[5])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* FOTO 07 */}

      <ProjectReveal delay={0.25}>
        <section className="portraitExperiment">
          <div className="portraitExperimentFrame">
            <Image
              src={photos[6].src}
              alt={content.work.portrait.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="100vw"
              style={imageStyle(photos[6])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* FOTO 08 */}

      <ProjectReveal delay={0.25}>
        <section className="portraitClosing">
          <div className="portraitClosingFrame">
            <Image
              src={photos[7].src}
              alt={content.work.portrait.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 54vw"
              style={imageStyle(photos[7])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* NEXT PROJECT */}

      <NextProject
        number={content.work.portrait.project.nextNumber}
        title={content.work.portrait.project.nextTitle}
        category={content.work.portrait.project.nextCategory}
        href={
          isEnglish
            ? "/en/projects/body-language"
            : "/projects/body-language"
        }
        image="/images/HECTOR_10_9_2300501.jpg"
        layoutId="body-image"
      />
    </main>
  );
}
