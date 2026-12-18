
import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import NextProject from "@/app/components/NextProject";
import { ProjectStructuredData } from "@/app/components/StructuredData";
import { readProject } from "@/app/lib/projectStorage";

import es from "@/app/content/es";
import Header from "@/app/components/Header";
import ProjectInfo from "@/app/components/ProjectInfo";
import SharedImage from "@/app/components/animations/SharedImage";
import ProjectReveal from "@/app/components/animations/ProjectReveal";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type SelectedFacesContent = typeof es;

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
    "/images/ENCINA_11_04_2200401_1.jpg"
  ),

  photos: [
    "/images/_MG_9154_1.jpg",
    "/images/564_1000000078695_564.jpg",
    "/images/ANGIE_7_07_2201133_1.jpg",
    "/images/672_8719797188465_672.jpg",
    "/images/BEA_14_10_2102050_1.jpg",
    "/images/_MG_1147.jpg",
    "/images/CLARA_2_07_2200964_1.jpg",
    "/images/_MG_8878.jpg",
    "/images/ENCINA_11_04_2200542_1.jpg",
    "/images/SARA_FUTURE_24_11_2102316_1.jpg",
    "/images/ANGIE_7_07_2201201.jpg",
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

async function getSelectedFacesData() {
  try {
    const data =
      await readProject<{
        hero?: unknown;
        photos?: unknown[];
      }>("selected-faces");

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
        { length: 11 },
        (_, index) =>
          normalizeImage(
            photos[index],
            defaultProject.photos[index]
          )
      ),
    };
  } catch (error) {
    console.error(
      "SELECTED FACES STORAGE ERROR:",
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
  title: "Selected Faces",

  description:
    "Selected Faces explores identity, gesture and presence through fashion and portrait photography by ONERABBIT.",

  alternates: {
    canonical: "/projects/selected-faces",
    languages: {
      "es-ES": "/projects/selected-faces",
      "en-US": "/en/projects/selected-faces",
    },
  },

  openGraph: {
    title: "Selected Faces — ONERABBIT",
    description:
      "Selected Faces explores identity, gesture and presence through fashion and portrait photography by ONERABBIT.",
    url: "/projects/selected-faces",
    siteName: "ONERABBIT",
    type: "website",
    locale: "es_ES",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/images/ENCINA_11_04_2200401_1.jpg",
        width: 1200,
        height: 1500,
        alt: "Selected Faces fashion portrait photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Selected Faces — ONERABBIT",
    description:
      "Selected Faces explores identity, gesture and presence through fashion and portrait photography by ONERABBIT.",
    images: ["/images/ENCINA_11_04_2200401_1.jpg"],
  },
};

export default async function SelectedFaces({
  content = es,
  isEnglish = false,
}: {
  content?: SelectedFacesContent;
  isEnglish?: boolean;
}) {
  const facesData =
    await getSelectedFacesData();

  const photos =
    facesData.photos;

  return (
    <main className="projectPage">
      <ProjectStructuredData
        name="Selected Faces"
        description="Selected Faces explores identity, gesture and presence through fashion and portrait photography by ONERABBIT."
        url={
          isEnglish
            ? "https://www.onerabbit.studio/en/projects/selected-faces"
            : "https://www.onerabbit.studio/projects/selected-faces"
        }
        image="https://www.onerabbit.studio/images/ENCINA_11_04_2200401_1.jpg"
        inLanguage={isEnglish ? "en" : "es"}
      />

      <Header content={content} />

      {/* INTRO */}

      <ProjectReveal delay={0.35}>
        <section className="projectIntro facesIntro">
          <span>
            {content.work.faces.number.split(" / ")[0]}
          </span>

          <div>
            <p>
              {content.work.faces.project.introCategory}
            </p>

            <h1>
              {content.work.faces.title[0]}
              <br />
              {content.work.faces.title[1]}
            </h1>
          </div>

          <span>
            {content.work.faces.year}
          </span>
        </section>
      </ProjectReveal>

      {/* HERO */}

      <section
        className="projectHero facesHero"
        style={
          {
            "--faces-hero-position":
              `${facesData.hero.positionX}% ${facesData.hero.positionY}%`,

            "--faces-hero-scale":
              facesData.hero.scale,

            overflow: "hidden",
          } as CSSProperties
        }
      >
        <style>{`
          .projectPage .facesHero img {
            object-position:
              var(--faces-hero-position, 50% 50%) !important;

            scale:
              var(--faces-hero-scale, 1);

            transform-origin:
              center center;
          }
        `}</style>

        <SharedImage
          layoutId="faces-image"
          src={facesData.hero.src}
          alt={content.work.faces.project.imageAlt}
        />
      </section>

      {/* STATEMENT */}

      <ProjectReveal delay={0.45}>
        <section className="projectStatement facesStatement">
          <p>
            {content.work.faces.project.statement[0]}
            <br />
            {content.work.faces.project.statement[1]}
          </p>
        </section>
      </ProjectReveal>

      <ProjectInfo
        client={content.work.faces.project.client}
        category={content.work.faces.project.infoCategory}
        year={content.work.faces.year}
        location={content.work.faces.project.location}
      />

      {/* FOTO 01 / FOTO 02 */}

      <ProjectReveal delay={0.25}>
        <section className="facesOpening">
          <div className="facesOpeningLarge">
            <Image
              src={photos[0].src}
              alt={content.work.faces.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 58vw"
              style={imageStyle(photos[0])}
            />
          </div>

          <div className="facesOpeningSmall">
            <Image
              src={photos[1].src}
              alt={content.work.faces.project.imageAlt}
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
        <section className="facesFeature">
          <div className="facesFeatureFrame">
            <Image
              src={photos[2].src}
              alt={content.work.faces.project.imageAlt}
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
        <section className="facesEditorialPair">
          <div className="facesEditorialLeft">
            <Image
              src={photos[3].src}
              alt={content.work.faces.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 44vw"
              style={imageStyle(photos[3])}
            />
          </div>

          <div className="facesEditorialRight">
            <Image
              src={photos[4].src}
              alt={content.work.faces.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 44vw"
              style={imageStyle(photos[4])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* FOTO 06 */}

      <ProjectReveal delay={0.25}>
        <section className="facesWideMoment">
          <div className="facesWideMomentFrame">
            <Image
              src={photos[5].src}
              alt={content.work.faces.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 78vw"
              style={imageStyle(photos[5])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* FOTO 07 / FOTO 08 */}

      <ProjectReveal delay={0.25}>
        <section className="facesOffsetPair">
          <div className="facesOffsetLarge">
            <Image
              src={photos[6].src}
              alt={content.work.faces.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 56vw"
              style={imageStyle(photos[6])}
            />
          </div>

          <div className="facesOffsetSmall">
            <Image
              src={photos[7].src}
              alt={content.work.faces.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 30vw"
              style={imageStyle(photos[7])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* FOTO 09 */}

      <ProjectReveal delay={0.25}>
        <section className="facesFull">
          <Image
            src={photos[8].src}
            alt={content.work.faces.project.imageAlt}
            fill
            className="projectPhoto"
            sizes="100vw"
            style={imageStyle(photos[8])}
          />
        </section>
      </ProjectReveal>

      {/* FOTO 10 / FOTO 11 */}

      <ProjectReveal delay={0.25}>
        <section className="facesClosingPair">
          <div className="facesClosingLeft">
            <Image
              src={photos[9].src}
              alt={content.work.faces.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 43vw"
              style={imageStyle(photos[9])}
            />
          </div>

          <div className="facesClosingRight">
            <Image
              src={photos[10].src}
              alt={content.work.faces.project.imageAlt}
              fill
              className="projectPhoto"
              sizes="(max-width: 800px) 100vw, 43vw"
              style={imageStyle(photos[10])}
            />
          </div>
        </section>
      </ProjectReveal>

      {/* NEXT PROJECT */}

      <NextProject
        number={content.work.faces.project.nextNumber}
        title={content.work.faces.project.nextTitle}
        category={content.work.faces.project.nextCategory}
        href={
          isEnglish
            ? "/en/projects/motorsport"
            : "/projects/motorsport"
        }
        image="/images/MOTORSPORT-HERO.jpg"
        layoutId="motorsport-image"
      />
    </main>
  );
}
