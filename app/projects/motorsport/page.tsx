import Image from "next/image";
import type { Metadata } from "next";

import NextProject from "@/app/components/NextProject";
import { ProjectStructuredData } from "@/app/components/StructuredData";

import es from "@/app/content/es";
import Header from "@/app/components/Header";
import ProjectReveal from "@/app/components/animations/ProjectReveal";
import MotorsportTextReveal from "@/app/components/animations/MotorsportTextReveal";

import { readProject } from "@/app/lib/projectStorage";

type MotorsportContent = typeof es;

type ImagePlacement = {
  src: string;
  positionX: number;
  positionY: number;
  scale: number;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;


/* =========================================================
   METADATA
   ========================================================= */

export const metadata: Metadata = {
  title: "Motorsport Photography",

  description:
    "Motorsport photography exploring speed, racing, machinery and human presence through action and documentary imagery by ONERABBIT.",

  alternates: {
    canonical: "/projects/motorsport",

    languages: {
      "es-ES": "/projects/motorsport",
      "en-US": "/en/projects/motorsport",
    },
  },

  openGraph: {
    title: "Motorsport Photography — ONERABBIT",

    description:
      "Motorsport photography exploring speed, racing, machinery and human presence through action and documentary imagery by ONERABBIT.",

    url: "/projects/motorsport",

    siteName: "ONERABBIT",

    type: "website",

    locale: "es_ES",

    alternateLocale: ["en_US"],

    images: [
      {
        url: "/images/MOTORSPORT-HERO.jpg",
        width: 1600,
        height: 900,
        alt: "Motorsport racing photography by ONERABBIT",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Motorsport Photography — ONERABBIT",

    description:
      "Motorsport photography exploring speed, racing, machinery and human presence through action and documentary imagery by ONERABBIT.",

    images: ["/images/MOTORSPORT-HERO.jpg"],
  },
};


/* =========================================================
   EDITORIAL IMAGE SLOTS
   ========================================================= */

const editorialSlots = [
  {
    type: "portrait",
    label: "MACHINE / DRIVER",
    alt: "Driver inside race car",
  },

  {
    type: "landscape",
    label: "RACING / SPEED",
    alt: "Racing detail",
  },

  {
    type: "portrait",
    label: "DETAIL / MACHINERY",
    alt: "Motorsport machinery detail",
  },

  {
    type: "portrait",
    label: "DRIVER / HUMAN",
    alt: "Driver portrait",
  },

  {
    type: "landscape",
    label: "RACING / MOTION",
    alt: "Race car in motion",
  },

  {
    type: "portrait",
    label: "MACHINE / DETAIL",
    alt: "Race car detail",
  },

  {
    type: "landscape",
    label: "ROAD / SPEED",
    alt: "Race car on the road",
  },

  {
    type: "portrait",
    label: "DRIVER / TEAM",
    alt: "Motorsport driver",
  },

  {
    type: "portrait",
    label: "MECHANICAL / DETAIL",
    alt: "Mechanical detail",
  },

  {
    type: "landscape",
    label: "RACING / LANDSCAPE",
    alt: "Race track landscape",
  },

  {
    type: "portrait",
    label: "MACHINE / BODYWORK",
    alt: "Race car bodywork",
  },

  {
    type: "landscape",
    label: "ACTION / SPEED",
    alt: "Race car action",
  },

  {
    type: "portrait",
    label: "HUMAN / RACING",
    alt: "Driver in race car",
  },

  {
    type: "portrait",
    label: "DETAIL / TEXTURE",
    alt: "Motorsport texture",
  },

  {
    type: "landscape",
    label: "ROAD / MACHINE",
    alt: "Race car on circuit",
  },

  {
    type: "portrait",
    label: "DRIVER / PORTRAIT",
    alt: "Motorsport driver portrait",
  },

  {
    type: "landscape",
    label: "RACING / MOTION",
    alt: "Race car moving at speed",
  },

  {
    type: "portrait",
    label: "MACHINE / DETAIL",
    alt: "Mechanical racing detail",
  },

  {
    type: "portrait",
    label: "TEAM / PADDOCK",
    alt: "Motorsport paddock",
  },

  {
    type: "landscape",
    label: "CLOSING / RACING",
    alt: "Race car final image",
  },
];


/* =========================================================
   EDITORIAL IMAGE
   ========================================================= */

function EditorialImage({
  src,
  alt,
  type,
  index,
  positionX = 50,
  positionY = 50,
  scale = 1,
}: {
  src: string;
  alt: string;
  type: "portrait" | "landscape";
  index: number;
  positionX?: number;
  positionY?: number;
  scale?: number;
}) {
  if (!src) {
    return (
      <div
        className={`motorsportEditorialImage motorsportEditorialImage--${type}`}
      />
    );
  }

  const isPortrait = type === "portrait";

  return (
    <div
      className={`motorsportEditorialImage motorsportEditorialImage--${type}`}
    >
      <div className="motorsportEditorialImageInner">
        <Image
          src={src}
          alt={alt}
          width={isPortrait ? 1200 : 1800}
          height={isPortrait ? 1500 : 1200}
          sizes={
            isPortrait
              ? "(max-width: 800px) 90vw, 30vw"
              : "(max-width: 800px) 94vw, 48vw"
          }
          className="motorsportEditorialPhoto"
          priority={index < 3}
          unoptimized={src.includes("_MG_7907.jpg")}
          style={{
            objectPosition: `${positionX}% ${positionY}%`,
            transform: `scale(${scale})`,
          }}
        />
      </div>

      <div className="motorsportImageMeta">
        <span>
          {String(index + 1).padStart(2, "0")} / 20
        </span>

        <span>
          {editorialSlots[index]?.label ?? ""}
        </span>
      </div>
    </div>
  );
}


/* =========================================================
   NORMALIZE IMAGE DATA
   ========================================================= */

function normalizeImage(
  image: unknown
): ImagePlacement {
  /*
   * Compatibilidad:
   *
   * Si todavía existe una foto antigua guardada
   * como string, la convertimos automáticamente
   * al nuevo formato.
   */

  if (typeof image === "string") {
    return {
      src: image,
      positionX: 50,
      positionY: 50,
      scale: 1,
    };
  }

  if (
    image &&
    typeof image === "object"
  ) {
    const value =
      image as Partial<ImagePlacement>;

    return {
      src:
        typeof value.src === "string"
          ? value.src
          : "",

      positionX:
        typeof value.positionX === "number"
          ? value.positionX
          : 50,

      positionY:
        typeof value.positionY === "number"
          ? value.positionY
          : 50,

      scale:
        typeof value.scale === "number"
          ? value.scale
          : 1,
    };
  }

  return {
    src: "",
    positionX: 50,
    positionY: 50,
    scale: 1,
  };
}


/* =========================================================
   READ MOTORSPORT JSON
   ========================================================= */

async function getMotorsportData() {
  try {
    const data = await readProject<{
      hero?: unknown;
      photos?: unknown[];
    }>("motorsport");

    const hero = normalizeImage(
      data.hero
    );

    const photos = Array.isArray(
      data.photos
    )
      ? data.photos
          .slice(0, 20)
          .map(normalizeImage)
      : [];

    return {
      hero,
      photos,
    };
  } catch (error) {
    console.error(
      "No se pudieron leer los datos de Motorsport:",
      error
    );

    if (process.env.VERCEL_ENV === "production") {
      throw error;
    }

    return {
      hero: {
        src: "/images/MOTORSPORT-HERO.jpg",
        positionX: 50,
        positionY: 50,
        scale: 1,
      },

      photos: [],
    };
  }
}


/* =========================================================
   PAGE
   ========================================================= */

export default async function Motorsport({
  content = es,
  isEnglish = false,
}: {
  content?: MotorsportContent;
  isEnglish?: boolean;
}) {
  const motorsportData =
    await getMotorsportData();

  const photos =
    motorsportData.photos;

  return (
    <main className="projectPage motorsportPage">

      {/* =====================================================
          STRUCTURED DATA
          ===================================================== */}

      <ProjectStructuredData
        name="Motorsport Photography"
        description="Motorsport photography exploring speed, racing, machinery and human presence through action and documentary imagery by ONERABBIT."
        url={
          isEnglish
            ? "https://www.onerabbit.studio/en/projects/motorsport"
            : "https://www.onerabbit.studio/projects/motorsport"
        }
        image="https://www.onerabbit.studio/images/MOTORSPORT-HERO.jpg"
        inLanguage={
          isEnglish ? "en" : "es"
        }
      />


      {/* =====================================================
          HEADER
          ===================================================== */}

      <Header content={content} />


      {/* =====================================================
          EDITORIAL INTRO
          ===================================================== */}

      <ProjectReveal delay={0.2}>
        <section className="motorsportEditorialIntro">

          <MotorsportTextReveal
            className="motorsportIntroTop"
            delay={0.05}
          >
            <span>
              ONERABBIT
            </span>

            <span>
              PHOTOGRAPHY / EDITORIAL SERIES
            </span>

            <span>
              MOTORSPORT
            </span>
          </MotorsportTextReveal>


          <MotorsportTextReveal
            className="motorsportHeroTitleReveal"
            delay={0.12}
          >
            <h1 className="motorsportHeroTitle">
              <span>
                MOTORSPORT
              </span>
            </h1>
          </MotorsportTextReveal>


          <MotorsportTextReveal
            className="motorsportIntroBottom"
            delay={0.2}
          >

            <p className="motorsportIntroDescription">
              <span>
                Speed, pressure
              </span>

              <span>
                and mechanical
              </span>

              <span>
                rhythm.
              </span>
            </p>


            <div className="motorsportIntroMeta">

              <span>
                RACING / DOCUMENTARY
              </span>

              <span>
                01 / 06
              </span>

            </div>

          </MotorsportTextReveal>

        </section>
      </ProjectReveal>


      {/* =====================================================
          HERO
          ===================================================== */}

      <ProjectReveal delay={0.25}>
        <section className="motorsportHeroEditorial">

          <Image
            src={
              motorsportData.hero.src
            }
            alt="Motorsport racing photography by ONERABBIT"
            width={2400}
            height={1350}
            priority
            sizes="100vw"
            className="motorsportHeroEditorialImage"
            style={{
              objectPosition: `${
                motorsportData.hero.positionX
              }% ${
                motorsportData.hero.positionY
              }%`,

              transform: `scale(${
                motorsportData.hero.scale
              })`,
            }}
          />


          <MotorsportTextReveal
            className="motorsportHeroOverlay"
            delay={0.12}
          >

            <span>
              ONERABBIT
            </span>

            <span>
              2026
            </span>

          </MotorsportTextReveal>

        </section>
      </ProjectReveal>


      {/* =====================================================
          STATEMENT
          ===================================================== */}

      <ProjectReveal delay={0.2}>
        <section className="motorsportEditorialStatement">

          <MotorsportTextReveal
            className="motorsportStatementNumber"
            delay={0.05}
          >
            01 / 06
          </MotorsportTextReveal>


          <MotorsportTextReveal
            className="motorsportStatementText"
            delay={0.08}
          >

            <p className="motorsportStatementLine">
              Motorsport is not only about the machine.
            </p>

            <p className="motorsportStatementBody">
              It is about pressure, repetition,
              mechanical precision and the human
              instinct to keep moving.
            </p>

          </MotorsportTextReveal>


          <MotorsportTextReveal
            className="motorsportStatementMeta"
            delay={0.2}
          >

            <span>
              RALLY / RACING / DOCUMENTARY
            </span>

            <span>
              MACHINE / DRIVER / TERRAIN
            </span>

          </MotorsportTextReveal>

        </section>
      </ProjectReveal>


      {/* =====================================================
          EDITORIAL SEQUENCE
          ===================================================== */}

      <section className="motorsportEditorialSequence">


        {/* ===================================================
            01
            MACHINE / DRIVER
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialRow motorsportRow01">

            <EditorialImage
              src={photos[0]?.src ?? ""}
              positionX={
                photos[0]?.positionX ?? 50
              }
              positionY={
                photos[0]?.positionY ?? 50
              }
              scale={
                photos[0]?.scale ?? 1
              }
              alt={editorialSlots[0].alt}
              type="portrait"
              index={0}
            />


            <MotorsportTextReveal
              className="motorsportEditorialText"
            >

              <span className="motorsportEditorialNumber">
                01
              </span>

              <h2 className="motorsportEditorialTitle">

                <span className="motorsportRevealLine">
                  MACHINE
                </span>

                <span className="motorsportRevealLine">
                  / DRIVER
                </span>

              </h2>

              <p className="motorsportEditorialParagraph">
                The relationship between
                driver and machine begins
                before the race starts.
              </p>

            </MotorsportTextReveal>


            <EditorialImage
              src={photos[1]?.src ?? ""}
              positionX={
                photos[1]?.positionX ?? 50
              }
              positionY={
                photos[1]?.positionY ?? 50
              }
              scale={
                photos[1]?.scale ?? 1
              }
              alt={editorialSlots[1].alt}
              type="landscape"
              index={1}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            02
            MECHANICAL RHYTHM
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialRow motorsportRow02">

            <EditorialImage
              src={photos[2]?.src ?? ""}
              positionX={
                photos[2]?.positionX ?? 50
              }
              positionY={
                photos[2]?.positionY ?? 50
              }
              scale={
                photos[2]?.scale ?? 1
              }
              alt={editorialSlots[2].alt}
              type="portrait"
              index={2}
            />


            <EditorialImage
              src={photos[3]?.src ?? ""}
              positionX={
                photos[3]?.positionX ?? 50
              }
              positionY={
                photos[3]?.positionY ?? 50
              }
              scale={
                photos[3]?.scale ?? 1
              }
              alt={editorialSlots[3].alt}
              type="portrait"
              index={3}
            />


            <MotorsportTextReveal
              className="motorsportEditorialText motorsportEditorialTextRight"
              delay={0.08}
            >

              <span className="motorsportEditorialNumber">
                02 / 06
              </span>

              <p className="motorsportEditorialParagraph motorsportShortStatement">
                Mechanical rhythm.
                <br />
                Repetition.
                <br />
                Speed.
              </p>

            </MotorsportTextReveal>


            <EditorialImage
              src={photos[4]?.src ?? ""}
              positionX={
                photos[4]?.positionX ?? 50
              }
              positionY={
                photos[4]?.positionY ?? 50
              }
              scale={
                photos[4]?.scale ?? 1
              }
              alt={editorialSlots[4].alt}
              type="landscape"
              index={4}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            03
            DETAIL / SPEED
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialRow motorsportRow03">

            <EditorialImage
              src={photos[5]?.src ?? ""}
              positionX={
                photos[5]?.positionX ?? 50
              }
              positionY={
                photos[5]?.positionY ?? 50
              }
              scale={
                photos[5]?.scale ?? 1
              }
              alt={editorialSlots[5].alt}
              type="portrait"
              index={5}
            />


            <EditorialImage
              src={photos[6]?.src ?? ""}
              positionX={
                photos[6]?.positionX ?? 50
              }
              positionY={
                photos[6]?.positionY ?? 50
              }
              scale={
                photos[6]?.scale ?? 1
              }
              alt={editorialSlots[6].alt}
              type="landscape"
              index={6}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            04
            HUMAN / PRESSURE
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialRow motorsportRow04">

            <MotorsportTextReveal
              className="motorsportEditorialText"
            >

              <span className="motorsportEditorialNumber">
                03 / 06
              </span>

              <h2 className="motorsportEditorialTitle">

                <span className="motorsportRevealLine">
                  HUMAN
                </span>

                <span className="motorsportRevealLine">
                  PRESSURE
                </span>

              </h2>

            </MotorsportTextReveal>


            <EditorialImage
              src={photos[7]?.src ?? ""}
              positionX={
                photos[7]?.positionX ?? 50
              }
              positionY={
                photos[7]?.positionY ?? 50
              }
              scale={
                photos[7]?.scale ?? 1
              }
              alt={editorialSlots[7].alt}
              type="portrait"
              index={7}
            />


            <EditorialImage
              src={photos[8]?.src ?? ""}
              positionX={
                photos[8]?.positionX ?? 50
              }
              positionY={
                photos[8]?.positionY ?? 50
              }
              scale={
                photos[8]?.scale ?? 1
              }
              alt={editorialSlots[8].alt}
              type="portrait"
              index={8}
            />


            <EditorialImage
              src={photos[9]?.src ?? ""}
              positionX={
                photos[9]?.positionX ?? 50
              }
              positionY={
                photos[9]?.positionY ?? 50
              }
              scale={
                photos[9]?.scale ?? 1
              }
              alt={editorialSlots[9].alt}
              type="landscape"
              index={9}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            05
            FULL PORTRAIT
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialFull">

            <EditorialImage
              src={photos[10]?.src ?? ""}
              positionX={
                photos[10]?.positionX ?? 50
              }
              positionY={
                photos[10]?.positionY ?? 50
              }
              scale={
                photos[10]?.scale ?? 1
              }
              alt={editorialSlots[10].alt}
              type="portrait"
              index={10}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            06
            IMAGE TRIPTYCH
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialRow motorsportRow05">

            <EditorialImage
              src={photos[11]?.src ?? ""}
              positionX={
                photos[11]?.positionX ?? 50
              }
              positionY={
                photos[11]?.positionY ?? 50
              }
              scale={
                photos[11]?.scale ?? 1
              }
              alt={editorialSlots[11].alt}
              type="landscape"
              index={11}
            />


            <EditorialImage
              src={photos[12]?.src ?? ""}
              positionX={
                photos[12]?.positionX ?? 50
              }
              positionY={
                photos[12]?.positionY ?? 50
              }
              scale={
                photos[12]?.scale ?? 1
              }
              alt={editorialSlots[12].alt}
              type="portrait"
              index={12}
            />


            <EditorialImage
              src={photos[13]?.src ?? ""}
              positionX={
                photos[13]?.positionX ?? 50
              }
              positionY={
                photos[13]?.positionY ?? 50
              }
              scale={
                photos[13]?.scale ?? 1
              }
              alt={editorialSlots[13].alt}
              type="portrait"
              index={13}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            07
            WIDE
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialWide">

            <EditorialImage
              src={photos[14]?.src ?? ""}
              positionX={
                photos[14]?.positionX ?? 50
              }
              positionY={
                photos[14]?.positionY ?? 50
              }
              scale={
                photos[14]?.scale ?? 1
              }
              alt={editorialSlots[14].alt}
              type="landscape"
              index={14}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            08
            DRIVER / PORTRAIT + ACTION
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialRow motorsportRow06">

            <EditorialImage
              src={photos[15]?.src ?? ""}
              positionX={
                photos[15]?.positionX ?? 50
              }
              positionY={
                photos[15]?.positionY ?? 50
              }
              scale={
                photos[15]?.scale ?? 1
              }
              alt={editorialSlots[15].alt}
              type="portrait"
              index={15}
            />


            <EditorialImage
              src={photos[16]?.src ?? ""}
              positionX={
                photos[16]?.positionX ?? 50
              }
              positionY={
                photos[16]?.positionY ?? 50
              }
              scale={
                photos[16]?.scale ?? 1
              }
              alt={editorialSlots[16].alt}
              type="landscape"
              index={16}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            09
            MACHINE / TEAM
            =================================================== */}

        <ProjectReveal delay={0.1}>

          <div className="motorsportEditorialRow motorsportRow07">

            <EditorialImage
              src={photos[17]?.src ?? ""}
              positionX={
                photos[17]?.positionX ?? 50
              }
              positionY={
                photos[17]?.positionY ?? 50
              }
              scale={
                photos[17]?.scale ?? 1
              }
              alt={editorialSlots[17].alt}
              type="portrait"
              index={17}
            />


            <MotorsportTextReveal
              className="motorsportEditorialText"
              delay={0.08}
            >

              <span className="motorsportEditorialNumber">
                05 / 06
              </span>

              <p className="motorsportEditorialParagraph motorsportShortStatement">
                Machine.
                <br />
                Driver.
                <br />
                Terrain.
              </p>

            </MotorsportTextReveal>


            <EditorialImage
              src={photos[18]?.src ?? ""}
              positionX={
                photos[18]?.positionX ?? 50
              }
              positionY={
                photos[18]?.positionY ?? 50
              }
              scale={
                photos[18]?.scale ?? 1
              }
              alt={editorialSlots[18].alt}
              type="portrait"
              index={18}
            />

          </div>

        </ProjectReveal>


        {/* ===================================================
            10
            CLOSING
            =================================================== */}

        <ProjectReveal delay={0.15}>

          <div className="motorsportEditorialClosing">

            <EditorialImage
              src={photos[19]?.src ?? ""}
              positionX={
                photos[19]?.positionX ?? 50
              }
              positionY={
                photos[19]?.positionY ?? 50
              }
              scale={
                photos[19]?.scale ?? 1
              }
              alt={editorialSlots[19].alt}
              type="landscape"
              index={19}
            />


            <MotorsportTextReveal
              className="motorsportClosingText"
            >

              <span className="motorsportEditorialNumber">
                06 / 06
              </span>

              <h2 className="motorsportClosingTitle">

                <span className="motorsportRevealLine">
                  RACING
                </span>

                <span className="motorsportRevealLine">
                  NEVER
                </span>

                <span className="motorsportRevealLine">
                  STOPS.
                </span>

              </h2>

              <span className="motorsportClosingMeta">
                ONERABBIT / 2026
              </span>

            </MotorsportTextReveal>

          </div>

        </ProjectReveal>

      </section>


      {/* =====================================================
          NEXT PROJECT
          ===================================================== */}

      <NextProject
        number={
          content.work.motorsport.project.nextNumber
        }

        title={
          content.work.motorsport.project.nextTitle
        }

        category={
          content.work.motorsport.project.nextCategory
        }

        href={
          isEnglish
            ? "/en/projects/portrait-studies"
            : "/projects/portrait-studies"
        }

        image="/images/ALBA_27_10_2301356.jpg"

        layoutId="portrait-image"
      />

    </main>
  );
}