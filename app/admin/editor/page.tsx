"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useState,
} from "react";

import NextProject from "@/app/components/NextProject";
import es from "@/app/content/es";
import Header from "@/app/components/Header";
import ProjectInfo from "@/app/components/ProjectInfo";
import ProjectReveal from "@/app/components/animations/ProjectReveal";

type ImagePlacement = {
  src: string;
  positionX: number;
  positionY: number;
  scale: number;
};

type ProjectData = {
  hero: ImagePlacement;
  photos: ImagePlacement[];
};

type ProjectKey =
  | "body-language"
  | "objects-performance"
  | "portrait-studies"
  | "selected-faces"
  | "motorsport";

type ActiveSlot =
  | "hero"
  | number
  | null;

const PROJECTS: Record<
  ProjectKey,
  {
    label: string;
    api: string;
    path: string;
    photoCount: number;
  }
> = {
  "body-language": {
    label: "Body Language",
    api: "/api/body-language",
    path: "/projects/body-language",
    photoCount: 12,
  },

  "objects-performance": {
    label: "Objects & Performance",
    api: "/api/objects-performance",
    path: "/projects/objects-performance",
    photoCount: 8,
  },

  "portrait-studies": {
    label: "Portrait Studies",
    api: "/api/portrait-studies",
    path: "/projects/portrait-studies",
    photoCount: 8,
  },

  "selected-faces": {
    label: "Selected Faces",
    api: "/api/selected-faces",
    path: "/projects/selected-faces",
    photoCount: 11,
  },

  "motorsport": {
    label: "Motorsport",
    api: "/api/motorsport",
    path: "/projects/motorsport",
    photoCount: 20,
  }
};

const initialObjectsProject: ProjectData = {
  hero: {
    src: "/images/2_Adizero.jpg",
    positionX: 50,
    positionY: 50,
    scale: 1,
  },

  photos: [
    "/images/1000_BIRKENSTOCK.jpg",
    "/images/frascos_14_01_23-028.jpg",
    "/images/8_Adizero.jpg",
    "/images/DSC_9557.jpg",
    "/images/frascos_14_01_23-081.jpg",
    "/images/1_Canadagoose_4_5.jpg",
    "/images/5_Canadagoose_4_5.jpg",
    "/images/1_197803822516.jpg",
  ].map((src) => ({
    src,
    positionX: 50,
    positionY: 50,
    scale: 1,
  })),
};

const initialPortraitProject: ProjectData = {
  hero: {
    src: "/images/ALBA_27_10_2301356.jpg",
    positionX: 50,
    positionY: 50,
    scale: 1,
  },

  photos: [
    "/images/_MG_5822.jpg",
    "/images/ALBA_27_10_2301569.jpg",
    "/images/_MG_1053.jpg",
    "/images/ANGIE_7_07_2201133_1.jpg",
    "/images/_MG_8878.jpg",
    "/images/ALBA_27_10_2301742.jpg",
    "/images/_MG_9023_1.jpg",
    "/images/_MG_9086_1.jpg",
  ].map((src) => ({
    src,
    positionX: 50,
    positionY: 50,
    scale: 1,
  })),
};

const initialSelectedProject: ProjectData = {
  hero: {
    src: "/images/ENCINA_11_04_2200401_1.jpg",
    positionX: 50,
    positionY: 50,
    scale: 1,
  },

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
  ].map((src) => ({
    src,
    positionX: 50,
    positionY: 50,
    scale: 1,
  })),
};

const initialMotorsportProject: ProjectData = {
  hero: {
    src: "/images/MOTORSPORT-HERO.jpg",
    positionX: 50,
    positionY: 50,
    scale: 1,
  },

  photos: [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ].map((src) => ({
    src,
    positionX: 50,
    positionY: 50,
    scale: 1,
  })),
};

const initialBodyProject: ProjectData = {
  hero: {
    src: "/images/HECTOR_10_9_2300501.jpg",
    positionX: 50,
    positionY: 50,
    scale: 1,
  },

  photos: Array.from(
    { length: 12 },
    () => ({
      src: "",
      positionX: 50,
      positionY: 50,
      scale: 1,
    })
  ),
};

const emptyImage = (): ImagePlacement => ({
  src: "",
  positionX: 50,
  positionY: 50,
  scale: 1,
});

const normalize = (
  value: unknown
): ImagePlacement => {
  if (
    typeof value === "string"
  ) {
    return {
      src: value,
      positionX: 50,
      positionY: 50,
      scale: 1,
    };
  }

  if (
    value &&
    typeof value === "object"
  ) {
    const v =
      value as Partial<ImagePlacement>;

    return {
      src:
        typeof v.src === "string"
          ? v.src
          : "",

      positionX:
        typeof v.positionX === "number"
          ? v.positionX
          : 50,

      positionY:
        typeof v.positionY === "number"
          ? v.positionY
          : 50,

      scale:
        typeof v.scale === "number"
          ? v.scale
          : 1,
    };
  }

  return emptyImage();
};

const imageStyle = (
  image: ImagePlacement
) => ({
  objectPosition:
    `${image.positionX}% ${image.positionY}%`,

  transform:
    `scale(${image.scale})`,

  transformOrigin:
    "center center",
});

function EditablePhoto({
  image,
  slot,
  onChange,
  onAdjust,
  children,
  className,
}: {
  image: ImagePlacement;
  slot: ActiveSlot;
  onChange: (
    slot: ActiveSlot
  ) => void;
  onAdjust: (
    slot: ActiveSlot
  ) => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`visualEditorPhoto ${
        className ?? ""
      }`}
      data-editor-slot={
        slot === "hero"
          ? "hero"
          : slot
      }
    >
      {children}

      <div className="visualEditorPhotoTools">
        <button
          type="button"
          onClick={() =>
            onChange(slot)
          }
        >
          CAMBIAR ↗
        </button>

        <button
          type="button"
          onClick={() =>
            onAdjust(slot)
          }
        >
          AJUSTAR ↗
        </button>
      </div>
    </div>
  );
}

export default function GeneralEditor() {
  const [
    selectedProject,
    setSelectedProject,
  ] =
    useState<ProjectKey>(
      "objects-performance"
    );

  const [
    project,
    setProject,
  ] =
    useState<ProjectData>(
      initialObjectsProject
    );

  const [
    images,
    setImages,
  ] =
    useState<string[]>([]);

  const [
    picker,
    setPicker,
  ] =
    useState<ActiveSlot>(null);

  const [
    editing,
    setEditing,
  ] =
    useState<ActiveSlot>(null);

  const [
    draft,
    setDraft,
  ] =
    useState<ImagePlacement | null>(
      null
    );

  const [
    search,
    setSearch,
  ] =
    useState("");

  const [
    loading,
    setLoading,
  ] =
    useState(false);

  const [
    saving,
    setSaving,
  ] =
    useState(false);

  const [
    saved,
    setSaved,
  ] =
    useState(false);

  const [loadedProject, setLoadedProject] = useState<ProjectKey | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const canEdit = loadedProject === selectedProject && !loading && !loadError;

  const currentConfig =
    PROJECTS[
      selectedProject
    ];

  /*
   * =========================================================
   * CARGAR PROYECTO
   * =========================================================
   */

  useEffect(() => {
    let cancelled = false;

    async function loadProject() {
      setLoading(true);
      setLoadedProject(null);
      setLoadError(false);
      setSaveError(false);
      setSaved(false);
      setPicker(null);
      setEditing(null);
      setDraft(null);

      try {
        const response =
          await fetch(
            currentConfig.api,
            {
              cache:
                "no-store",
            }
          );

        if (!response.ok) {
          throw new Error(
            "No se pudo cargar el proyecto."
          );
        }

        const data =
          await response.json();

        if (cancelled) {
          return;
        }

        if (
          data.success === false ||
          !data.project?.hero ||
          !Array.isArray(data.project.photos) ||
          data.project.photos.length !== currentConfig.photoCount ||
          !Array.isArray(data.images) ||
          data.images.length === 0
        ) {
          throw new Error("Datos del proyecto incompletos.");
        }

        const rawPhotos =
          Array.isArray(
            data.project?.photos
          )
            ? data.project.photos
            : [];

        const photos =
          Array.from(
            {
              length:
                currentConfig.photoCount,
            },
            (_, index) =>
              normalize(
                rawPhotos[index]
              )
          );

        setProject({
          hero:
            normalize(
              data.project?.hero
            ),
          photos,
        });

        setImages(
          Array.isArray(
            data.images
          )
            ? data.images
            : []
        );
        setLoadedProject(selectedProject);
      } catch (error) {
        if (cancelled) return;
        setLoadError(true);
        setLoadedProject(null);
        setImages([]);
        console.error(
          "ERROR CARGANDO PROYECTO:",
          error
        );

        if (
          selectedProject ===
          "objects-performance"
        ) {
          setProject(
            initialObjectsProject
          );
        }

        if (
          selectedProject ===
          "portrait-studies"
        ) {
          setProject(
            initialPortraitProject
          );
        }

        if (
          selectedProject ===
          "body-language"
        ) {
          setProject(
            initialBodyProject
          );
        }

if (
  selectedProject ===
  "selected-faces"
) {
  setProject(
    initialSelectedProject
  );
}

if (
  selectedProject ===
  "motorsport"
) {
  setProject(
    initialMotorsportProject
  );
}

      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProject();

    return () => {
      cancelled = true;
    };
  }, [
    selectedProject,
    currentConfig.api,
    currentConfig.photoCount,
  ]);

  /*
   * =========================================================
   * BUSCADOR
   * =========================================================
   */

  const filteredImages =
    useMemo(() => {
      const q =
        search
          .trim()
          .toLowerCase();

      return images.filter(
        (name) =>
          !q ||
          name
            .toLowerCase()
            .includes(q)
      );
    }, [
      images,
      search,
    ]);

  /*
   * =========================================================
   * GET IMAGE
   * =========================================================
   */

  const getImage = (
    slot: ActiveSlot
  ) =>
    slot === "hero"
      ? project.hero
      : typeof slot ===
          "number"
        ? project.photos[
            slot
          ]
        : null;

  /*
   * =========================================================
   * UPDATE IMAGE
   * =========================================================
   */

  const updateImage = (
    slot: ActiveSlot,
    image: ImagePlacement
  ) => {
    if (
      slot === "hero"
    ) {
      setProject(
        (current) => ({
          ...current,
          hero: image,
        })
      );

      return;
    }

    if (
      typeof slot ===
      "number"
    ) {
      setProject(
        (current) => ({
          ...current,

          photos:
            current.photos.map(
              (
                item,
                index
              ) =>
                index === slot
                  ? image
                  : item
            ),
        })
      );
    }
  };

  /*
   * =========================================================
   * OPEN ADJUST
   * =========================================================
   */

  const openAdjust = (
    slot: ActiveSlot
  ) => {
    const image =
      getImage(slot);

    if (
      !image?.src
    ) {
      return;
    }

    setEditing(slot);

    setDraft({
      ...image,
    });
  };

  /*
   * =========================================================
   * CHOOSE IMAGE
   * =========================================================
   */

  const chooseImage = (
    filename: string
  ) => {
    if (
      picker === null
    ) {
      return;
    }

    const next = {
      src:
        `/images/${filename}`,
      positionX: 50,
      positionY: 50,
      scale: 1,
    };

    updateImage(
      picker,
      next
    );

    setPicker(null);
    setSearch("");

    setEditing(
      picker
    );

    setDraft(
      next
    );
  };

  /*
   * =========================================================
   * SAVE DRAFT
   * =========================================================
   */

  const saveDraft = () => {
    if (
      editing !== null &&
      draft
    ) {
      updateImage(
        editing,
        draft
      );
    }

    setEditing(null);
    setDraft(null);
  };

  /*
   * =========================================================
   * SAVE PROJECT
   * =========================================================
   */

  const saveAll =
    async () => {
      if (!canEdit || saving) return;
      setSaveError(false);
      setSaving(true);
      setSaved(false);

      try {
        const response =
          await fetch(
            currentConfig.api,
            {
              method:
                "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body:
                JSON.stringify(
                  project
                ),
            }
          );

        if (
          !response.ok
        ) {
          throw new Error(
            "No se pudieron guardar los cambios."
          );
        }

        setSaved(true);

        window.setTimeout(
          () =>
            setSaved(false),
          2200
        );
      } catch (error) {
        setSaveError(true);
        console.error(
          error
        );
      } finally {
        setSaving(false);
      }
    };

  /*
   * =========================================================
   * IMAGE
   * =========================================================
   */

  const editorImage = (
    image:
      | ImagePlacement
      | undefined,
    alt: string
  ) => {
    const safeImage =
      image ?? {
        src: "",
        positionX: 50,
        positionY: 50,
        scale: 1,
      };

    if (
      !safeImage.src
    ) {
      return (
        <div
          className="
            visualEditorEmptyPhoto
          "
          aria-label="Sin imagen"
        />
      );
    }

    return (
      <Image
        src={
          safeImage.src
        }
        alt={alt}
        fill
        sizes="100vw"
        className="projectPhoto"
        style={
          imageStyle(
            safeImage
          )
        }
      />
    );
  };

  /*
   * =========================================================
   * RENDER OBJECTS
   * =========================================================
   */

  const renderObjects =
    () => (
      <>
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
                es.work.objects.number.split(
                  " / "
                )[0]
              }
            </span>

            <div>
              <p>
                {
                  es.work.objects
                    .project
                    .introCategory
                }
              </p>

              <h1>
                {
                  es.work.objects
                    .title[0]
                }

                <br />

                {
                  es.work.objects
                    .title[1]
                }
              </h1>
            </div>

            <span>
              {
                es.work.objects.year
              }
            </span>
          </section>
        </ProjectReveal>

        <section
          className="
            projectHero
            objectsHero
            visualEditorFrame
          "
        >
          <EditablePhoto
            image={
              project.hero
            }
            slot="hero"
            onChange={
              setPicker
            }
            onAdjust={
              openAdjust
            }
          >
            {editorImage(
              project.hero,
              es.work.objects
                .project
                .imageAlt
            )}
          </EditablePhoto>
        </section>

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
                es.work.objects
                  .project
                  .statement[0]
              }

              <br />

              {
                es.work.objects
                  .project
                  .statement[1]
              }
            </p>
          </section>
        </ProjectReveal>

        <ProjectInfo
          client={
            es.work.objects
              .project.client
          }
          category={
            es.work.objects
              .project
              .infoCategory
          }
          year={
            es.work.objects.year
          }
          location={
            es.work.objects
              .project.location
          }
        />

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              objectsOpening
            "
          >
            <EditablePhoto
              image={
                project.photos[0]
              }
              slot={0}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                objectsOpeningLarge
              "
            >
              {editorImage(
                project.photos[0],
                "Birkenstock still life"
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[1]
              }
              slot={1}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                objectsOpeningSmall
              "
            >
              {editorImage(
                project.photos[1],
                "Product still life"
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              objectsTechnical
            "
          >
            <EditablePhoto
              image={
                project.photos[2]
              }
              slot={2}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                objectsTechnicalFrame
              "
            >
              {editorImage(
                project.photos[2],
                "Adizero"
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              objectsContrastPair
            "
          >
            <EditablePhoto
              image={
                project.photos[3]
              }
              slot={3}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                objectsContrastTall
              "
            >
              {editorImage(
                project.photos[3],
                "Sneaker product study"
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[4]
              }
              slot={4}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                objectsContrastSquare
              "
            >
              {editorImage(
                project.photos[4],
                "Fragrance still life"
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              objectsCampaign
            "
          >
            <EditablePhoto
              image={
                project.photos[5]
              }
              slot={5}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                objectsCampaignFrame
              "
            >
              {editorImage(
                project.photos[5],
                "Canada Goose campaign"
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              objectsCampaignPair
            "
          >
            <EditablePhoto
              image={
                project.photos[6]
              }
              slot={6}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                objectsCampaignPortrait
              "
            >
              {editorImage(
                project.photos[6],
                "Canada Goose campaign portrait"
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[7]
              }
              slot={7}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                objectsGraphic
              "
            >
              {editorImage(
                project.photos[7],
                "North Face and Bialetti still life"
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <NextProject
          number={
            es.work.objects
              .project
              .nextNumber
          }
          title={
            es.work.objects
              .project
              .nextTitle
          }
          category={
            es.work.objects
              .project
              .nextCategory
          }
          href="/projects/selected-faces"
          image="/images/ENCINA_11_04_2200401_1.jpg"
          layoutId="faces-image"
        />
      </>
    );

  /*
   * =========================================================
   * RENDER PORTRAIT STUDIES
   * =========================================================
   */

  const renderPortraitStudies =
    () => (
      <>
        <ProjectReveal
          delay={0.35}
        >
          <section
            className="
              projectIntro
              portraitIntro
            "
          >
            <span>
              {
                es.work.portrait.number.split(
                  " / "
                )[0]
              }
            </span>

            <div>
              <p>
                {
                  es.work.portrait
                    .project
                    .introCategory
                }
              </p>

              <h1>
                {
                  es.work.portrait
                    .title[0]
                }

                <br />

                {
                  es.work.portrait
                    .title[1]
                }
              </h1>
            </div>

            <span>
              {
                es.work.portrait
                  .year
              }
            </span>
          </section>
        </ProjectReveal>

        <section
          className="
            projectHero
            portraitHero
            visualEditorFrame
          "
        >
          <EditablePhoto
            image={
              project.hero
            }
            slot="hero"
            onChange={
              setPicker
            }
            onAdjust={
              openAdjust
            }
          >
            {editorImage(
              project.hero,
              es.work.portrait
                .project
                .imageAlt
            )}
          </EditablePhoto>
        </section>

        <ProjectReveal
          delay={0.45}
        >
          <section
            className="
              projectStatement
              portraitStatement
            "
          >
            <p>
              {
                es.work.portrait
                  .project
                  .statement[0]
              }

              <br />

              {
                es.work.portrait
                  .project
                  .statement[1]
              }
            </p>
          </section>
        </ProjectReveal>

        <ProjectInfo
          client={
            es.work.portrait
              .project.client
          }
          category={
            es.work.portrait
              .project
              .infoCategory
          }
          year={
            es.work.portrait.year
          }
          location={
            es.work.portrait
              .project.location
          }
        />

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              portraitOpening
            "
          >
            <EditablePhoto
              image={
                project.photos[0]
              }
              slot={0}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                portraitOpeningLarge
              "
            >
              {editorImage(
                project.photos[0],
                es.work.portrait
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[1]
              }
              slot={1}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                portraitOpeningSmall
              "
            >
              {editorImage(
                project.photos[1],
                es.work.portrait
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              portraitQuiet
            "
          >
            <EditablePhoto
              image={
                project.photos[2]
              }
              slot={2}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                portraitQuietFrame
              "
            >
              {editorImage(
                project.photos[2],
                es.work.portrait
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              portraitShadowPair
            "
          >
            <EditablePhoto
              image={
                project.photos[3]
              }
              slot={3}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                portraitShadowLeft
              "
            >
              {editorImage(
                project.photos[3],
                es.work.portrait
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[4]
              }
              slot={4}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                portraitShadowRight
              "
            >
              {editorImage(
                project.photos[4],
                es.work.portrait
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              portraitColorMoment
            "
          >
            <EditablePhoto
              image={
                project.photos[5]
              }
              slot={5}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                portraitColorFrame
              "
            >
              {editorImage(
                project.photos[5],
                es.work.portrait
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              portraitExperiment
            "
          >
            <EditablePhoto
              image={
                project.photos[6]
              }
              slot={6}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                portraitExperimentFrame
              "
            >
              {editorImage(
                project.photos[6],
                es.work.portrait
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              portraitClosing
            "
          >
            <EditablePhoto
              image={
                project.photos[7]
              }
              slot={7}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                portraitClosingFrame
              "
            >
              {editorImage(
                project.photos[7],
                es.work.portrait
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <NextProject
          number={
            es.work.portrait
              .project
              .nextNumber
          }
          title={
            es.work.portrait
              .project
              .nextTitle
          }
          category={
            es.work.portrait
              .project
              .nextCategory
          }
          href="/projects/body-language"
          image="/images/HECTOR_10_9_2300501.jpg"
          layoutId="body-image"
        />
      </>
    );

  /*
   * =========================================================
   * RENDER SELECTED FACES
   * =========================================================
   */

  const renderSelectedFaces =
    () => (
      <>
        <ProjectReveal
          delay={0.35}
        >
          <section
            className="
              projectIntro
              facesIntro
            "
          >
            <span>
              {
                es.work.faces.number.split(
                  " / "
                )[0]
              }
            </span>

            <div>
              <p>
                {
                  es.work.faces
                    .project
                    .introCategory
                }
              </p>

              <h1>
                {
                  es.work.faces.title[0]
                }

                <br />

                {
                  es.work.faces.title[1]
                }
              </h1>
            </div>

            <span>
              {
                es.work.faces.year
              }
            </span>
          </section>
        </ProjectReveal>

        <section
          className="
            projectHero
            facesHero
            visualEditorFrame
          "
        >
          <EditablePhoto
            image={
              project.hero
            }
            slot="hero"
            onChange={
              setPicker
            }
            onAdjust={
              openAdjust
            }
          >
            {editorImage(
              project.hero,
              es.work.faces
                .project
                .imageAlt
            )}
          </EditablePhoto>
        </section>

        <ProjectReveal
          delay={0.45}
        >
          <section
            className="
              projectStatement
              facesStatement
            "
          >
            <p>
              {
                es.work.faces
                  .project
                  .statement[0]
              }

              <br />

              {
                es.work.faces
                  .project
                  .statement[1]
              }
            </p>
          </section>
        </ProjectReveal>

        <ProjectInfo
          client={
            es.work.faces
              .project.client
          }
          category={
            es.work.faces
              .project
              .infoCategory
          }
          year={
            es.work.faces.year
          }
          location={
            es.work.faces
              .project.location
          }
        />

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              facesOpening
            "
          >
            <EditablePhoto
              image={
                project.photos[0]
              }
              slot={0}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesOpeningLarge
              "
            >
              {editorImage(
                project.photos[0],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[1]
              }
              slot={1}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesOpeningSmall
              "
            >
              {editorImage(
                project.photos[1],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              facesFeature
            "
          >
            <EditablePhoto
              image={
                project.photos[2]
              }
              slot={2}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesFeatureFrame
              "
            >
              {editorImage(
                project.photos[2],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              facesEditorialPair
            "
          >
            <EditablePhoto
              image={
                project.photos[3]
              }
              slot={3}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesEditorialLeft
              "
            >
              {editorImage(
                project.photos[3],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[4]
              }
              slot={4}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesEditorialRight
              "
            >
              {editorImage(
                project.photos[4],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              facesWideMoment
            "
          >
            <EditablePhoto
              image={
                project.photos[5]
              }
              slot={5}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesWideMomentFrame
              "
            >
              {editorImage(
                project.photos[5],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              facesOffsetPair
            "
          >
            <EditablePhoto
              image={
                project.photos[6]
              }
              slot={6}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesOffsetLarge
              "
            >
              {editorImage(
                project.photos[6],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[7]
              }
              slot={7}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesOffsetSmall
              "
            >
              {editorImage(
                project.photos[7],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              facesFull
            "
          >
            <EditablePhoto
              image={
                project.photos[8]
              }
              slot={8}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
            >
              {editorImage(
                project.photos[8],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              facesClosingPair
            "
          >
            <EditablePhoto
              image={
                project.photos[9]
              }
              slot={9}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesClosingLeft
              "
            >
              {editorImage(
                project.photos[9],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[10]
              }
              slot={10}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                facesClosingRight
              "
            >
              {editorImage(
                project.photos[10],
                es.work.faces
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <NextProject
          number={
            es.work.faces
              .project
              .nextNumber
          }
          title={
            es.work.faces
              .project
              .nextTitle
          }
          category={
            es.work.faces
              .project
              .nextCategory
          }
          href="/projects/motorsport"
          image="/images/MOTORSPORT-HERO.jpg"
          layoutId="motorsport-image"
        />
      </>
    );

  /*
   * =========================================================
   * RENDER MOTORSPORT
   * =========================================================
   */

const renderMotorsport = () => {
  const motorsportImage = (
    index: number,
    type: "portrait" | "landscape",
    alt: string
  ) => {
    const image = project.photos[index];

    return (
      <EditablePhoto
        image={image}
        slot={index}
        onChange={setPicker}
        onAdjust={openAdjust}
        className={`motorsportEditorialImage motorsportEditorialImage--${type}`}
      >
        <div className="motorsportEditorialImageInner">
          {editorImage(image, alt)}
        </div>

        <div className="motorsportImageMeta">
          <span>
            {String(index + 1).padStart(2, "0")} / 20
          </span>

          <span>
            {[
              "MACHINE / DRIVER",
              "RACING / SPEED",
              "DETAIL / MACHINERY",
              "DRIVER / HUMAN",
              "RACING / MOTION",
              "MACHINE / DETAIL",
              "ROAD / SPEED",
              "DRIVER / TEAM",
              "MECHANICAL / DETAIL",
              "RACING / LANDSCAPE",
              "MACHINE / BODYWORK",
              "ACTION / SPEED",
              "HUMAN / RACING",
              "DETAIL / TEXTURE",
              "ROAD / MACHINE",
              "DRIVER / PORTRAIT",
              "RACING / MOTION",
              "MACHINE / DETAIL",
              "TEAM / PADDOCK",
              "CLOSING / RACING",
            ][index] ?? ""}
          </span>
        </div>
      </EditablePhoto>
    );
  };

  return (
    <>
      {/* =====================================================
          EDITORIAL INTRO
          ===================================================== */}

      <ProjectReveal delay={0.2}>
        <section className="motorsportEditorialIntro">
          <div className="motorsportIntroTop">
            <span>ONERABBIT</span>

            <span>
              PHOTOGRAPHY / EDITORIAL SERIES
            </span>

            <span>MOTORSPORT</span>
          </div>

          <div className="motorsportHeroTitleReveal">
            <h1 className="motorsportHeroTitle">
              <span>MOTORSPORT</span>
            </h1>
          </div>

          <div className="motorsportIntroBottom">
            <p className="motorsportIntroDescription">
              <span>Speed, pressure</span>
              <span>and mechanical</span>
              <span>rhythm.</span>
            </p>

            <div className="motorsportIntroMeta">
              <span>
                RACING / DOCUMENTARY
              </span>

              <span>
                01 / 06
              </span>
            </div>
          </div>
        </section>
      </ProjectReveal>

{/* =====================================================
    HERO
    ===================================================== */}

<ProjectReveal delay={0.25}>
  <section className="motorsportHeroEditorial">
  <EditablePhoto
    image={project.hero}
    slot="hero"
    onChange={setPicker}
    onAdjust={openAdjust}
    className="motorsportHeroEditorialImage"
  >
    {editorImage(
      project.hero,
      "Motorsport racing photography by ONERABBIT"
    )}
  </EditablePhoto>

  <div className="motorsportHeroOverlay">
    <span>ONERABBIT</span>
    <span>2026</span>
  </div>
</section>
</ProjectReveal>

      {/* =====================================================
          STATEMENT
          ===================================================== */}

      <ProjectReveal delay={0.2}>
        <section className="motorsportEditorialStatement">
          <div className="motorsportStatementNumber">
            01 / 06
          </div>

          <div className="motorsportStatementText">
            <p className="motorsportStatementLine">
              Motorsport is not only about the machine.
            </p>

            <p className="motorsportStatementBody">
              It is about pressure, repetition,
              mechanical precision and the human
              instinct to keep moving.
            </p>
          </div>

          <div className="motorsportStatementMeta">
            <span>
              RALLY / RACING / DOCUMENTARY
            </span>

            <span>
              MACHINE / DRIVER / TERRAIN
            </span>
          </div>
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

            {motorsportImage(
              0,
              "portrait",
              "Driver inside race car"
            )}

            <div className="motorsportEditorialText">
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
            </div>

            {motorsportImage(
              1,
              "landscape",
              "Racing detail"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            02
            MECHANICAL RHYTHM
            =================================================== */}

        <ProjectReveal delay={0.1}>
          <div className="motorsportEditorialRow motorsportRow02">

            {motorsportImage(
              2,
              "portrait",
              "Motorsport machinery detail"
            )}

            {motorsportImage(
              3,
              "portrait",
              "Driver portrait"
            )}

            <div className="motorsportEditorialText motorsportEditorialTextRight">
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
            </div>

            {motorsportImage(
              4,
              "landscape",
              "Race car in motion"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            03
            DETAIL / SPEED
            =================================================== */}

        <ProjectReveal delay={0.1}>
          <div className="motorsportEditorialRow motorsportRow03">

            {motorsportImage(
              5,
              "portrait",
              "Race car detail"
            )}

            {motorsportImage(
              6,
              "landscape",
              "Race car on the road"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            04
            HUMAN / PRESSURE
            =================================================== */}

        <ProjectReveal delay={0.1}>
          <div className="motorsportEditorialRow motorsportRow04">

            <div className="motorsportEditorialText">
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
            </div>

            {motorsportImage(
              7,
              "portrait",
              "Motorsport driver"
            )}

            {motorsportImage(
              8,
              "portrait",
              "Mechanical detail"
            )}

            {motorsportImage(
              9,
              "landscape",
              "Race track landscape"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            05
            FULL PORTRAIT
            =================================================== */}

        <ProjectReveal delay={0.1}>
          <div className="motorsportEditorialFull">

            {motorsportImage(
              10,
              "portrait",
              "Race car bodywork"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            06
            IMAGE TRIPTYCH
            =================================================== */}

        <ProjectReveal delay={0.1}>
          <div className="motorsportEditorialRow motorsportRow05">

            {motorsportImage(
              11,
              "landscape",
              "Race car action"
            )}

            {motorsportImage(
              12,
              "portrait",
              "Driver in race car"
            )}

            {motorsportImage(
              13,
              "portrait",
              "Motorsport texture"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            07
            WIDE
            =================================================== */}

        <ProjectReveal delay={0.1}>
          <div className="motorsportEditorialWide">

            {motorsportImage(
              14,
              "landscape",
              "Race car on circuit"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            08
            DRIVER / PORTRAIT + ACTION
            =================================================== */}

        <ProjectReveal delay={0.1}>
          <div className="motorsportEditorialRow motorsportRow06">

            {motorsportImage(
              15,
              "portrait",
              "Motorsport driver portrait"
            )}

            {motorsportImage(
              16,
              "landscape",
              "Race car moving at speed"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            09
            MACHINE / TEAM
            =================================================== */}

        <ProjectReveal delay={0.1}>
          <div className="motorsportEditorialRow motorsportRow07">

            {motorsportImage(
              17,
              "portrait",
              "Mechanical racing detail"
            )}

            <div className="motorsportEditorialText">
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
            </div>

            {motorsportImage(
              18,
              "portrait",
              "Motorsport paddock"
            )}

          </div>
        </ProjectReveal>

        {/* ===================================================
            10
            CLOSING
            =================================================== */}

        <ProjectReveal delay={0.15}>
          <div className="motorsportEditorialClosing">

            {motorsportImage(
              19,
              "landscape",
              "Race car final image"
            )}

            <div className="motorsportClosingText">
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
            </div>

          </div>
        </ProjectReveal>

      </section>

      {/* =====================================================
          NEXT PROJECT
          ===================================================== */}

      <NextProject
        number={
          es.work.motorsport.project.nextNumber
        }
        title={
          es.work.motorsport.project.nextTitle
        }
        category={
          es.work.motorsport.project.nextCategory
        }
        href="/projects/portrait-studies"
        image="/images/ALBA_27_10_2301356.jpg"
        layoutId="portrait-image"
      />
    </>
  );
};

  /*
   * =========================================================
   * RENDER BODY LANGUAGE
   * =========================================================
   */

  const renderBodyLanguage =
    () => (
      <>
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
                es.work.body.number.split(
                  " / "
                )[0]
              }
            </span>

            <div>
              <p>
                {
                  es.work.body
                    .project
                    .introCategory
                }
              </p>

              <h1>
                {
                  es.work.body
                    .title[0]
                }

                <br />

                {
                  es.work.body
                    .title[1]
                }
              </h1>
            </div>

            <span>
              {
                es.work.body.year
              }
            </span>
          </section>
        </ProjectReveal>

<section className="projectHero bodyHero visualEditorFrame">
  <EditablePhoto
    image={project.hero}
    slot="hero"
    onChange={setPicker}
    onAdjust={openAdjust}
  >
    {editorImage(
      project.hero,
      es.work.body.project.imageAlt
    )}
  </EditablePhoto>
</section>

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
                es.work.body
                  .project
                  .statement[0]
              }

              <br />

              {
                es.work.body
                  .project
                  .statement[1]
              }
            </p>
          </section>
        </ProjectReveal>

        <ProjectInfo
          client={
            es.work.body
              .project.client
          }
          category={
            es.work.body
              .project
              .infoCategory
          }
          year={
            es.work.body.year
          }
          location={
            es.work.body
              .project.location
          }
        />

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              bodyOpeningPair
            "
          >
            <EditablePhoto
              image={
                project.photos[0]
              }
              slot={0}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyOpeningLarge
              "
            >
              {editorImage(
                project.photos[0],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[1]
              }
              slot={1}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyOpeningSmall
              "
            >
              {editorImage(
                project.photos[1],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              bodySculpture
            "
          >
            <EditablePhoto
              image={
                project.photos[2]
              }
              slot={2}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodySculptureFrame
              "
            >
              {editorImage(
                project.photos[2],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              bodyVerticalPair
            "
          >
            <EditablePhoto
              image={
                project.photos[3]
              }
              slot={3}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyVerticalFrame
                bodyVerticalLeft
              "
            >
              {editorImage(
                project.photos[3],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[4]
              }
              slot={4}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyVerticalFrame
                bodyVerticalRight
              "
            >
              {editorImage(
                project.photos[4],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              bodyFullMoment
            "
          >
            <EditablePhoto
              image={
                project.photos[5]
              }
              slot={5}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
            >
              {editorImage(
                project.photos[5],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              bodyWideBreath
            "
          >
            <EditablePhoto
              image={
                project.photos[6]
              }
              slot={6}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyWideBreathFrame
              "
            >
              {editorImage(
                project.photos[6],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              bodyInversePair
            "
          >
            <EditablePhoto
              image={
                project.photos[7]
              }
              slot={7}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyInverseLarge
              "
            >
              {editorImage(
                project.photos[7],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[8]
              }
              slot={8}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyInverseSmall
              "
            >
              {editorImage(
                project.photos[8],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.25}
        >
          <section
            className="
              bodyMotionPair
            "
          >
            <EditablePhoto
              image={
                project.photos[9]
              }
              slot={9}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyMotionFrame
              "
            >
              {editorImage(
                project.photos[9],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>

            <EditablePhoto
              image={
                project.photos[10]
              }
              slot={10}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyMotionFrame
                bodyMotionOffset
              "
            >
              {editorImage(
                project.photos[10],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <ProjectReveal
          delay={0.3}
        >
          <section
            className="
              bodyClosing
            "
          >
            <EditablePhoto
              image={
                project.photos[11]
              }
              slot={11}
              onChange={
                setPicker
              }
              onAdjust={
                openAdjust
              }
              className="
                bodyClosingFrame
              "
            >
              {editorImage(
                project.photos[11],
                es.work.body
                  .project
                  .imageAlt
              )}
            </EditablePhoto>
          </section>
        </ProjectReveal>

        <NextProject
          number={
            es.work.body
              .project
              .nextNumber
          }
          title={
            es.work.body
              .project
              .nextTitle
          }
          category={
            es.work.body
              .project
              .nextCategory
          }
          href="/projects/objects-performance"
          image="/images/2_Adizero.jpg"
          layoutId="product-image"
        />
      </>
    );

  /*
   * =========================================================
   * PAGE
   * =========================================================
   */

  return (
    <main
      className="
        projectPage
        visualEditorPage
      "
    >
      <div
        className="
          visualEditorBar
          visualEditorGeneralBar
        "
      >
        <div
          className="
            visualEditorProjectSelector
          "
        >
          <span>
            ONERABBIT / EDITOR
          </span>

          <select
            disabled={saving}
            value={
              selectedProject
            }
            onChange={(event) => {
              setLoadedProject(null);
              setLoadError(false);
              setSaveError(false);
              setPicker(null);
              setEditing(null);
              setDraft(null);
              setSelectedProject(event.target.value as ProjectKey);
            }}
          >
            <option value="objects-performance">
              OBJECTS & PERFORMANCE
            </option>

            <option value="portrait-studies">
              PORTRAIT STUDIES
            </option>

            <option value="body-language">
              BODY LANGUAGE
            </option>

<option value="selected-faces">
  SELECTED FACES
</option>

<option value="motorsport">
  MOTORSPORT
</option>

          </select>
        </div>

        <div>
          <a
            href={
              currentConfig.path
            }
            target="_blank"
            rel="noreferrer"
          >
            VER WEB ↗
          </a>

          <button
            type="button"
            onClick={
              saveAll
            }
            disabled={
              saving ||
              !canEdit
            }
          >
            {saving
              ? "GUARDANDO..."
              : saved
                ? "GUARDADO ✓"
                : "GUARDAR"}
          </button>
        </div>
      </div>

      <Header
        content={es}
      />

{saveError && (
  <p role="alert" style={{ padding: "24px", textAlign: "center" }}>
    NO SE PUDIERON GUARDAR LOS CAMBIOS. INTÉNTALO DE NUEVO.
  </p>
)}

{loadError ? (
  <div role="alert" style={{ padding: "120px 24px", textAlign: "center" }}>
    NO SE PUDO CARGAR EL PROYECTO. GUARDADO BLOQUEADO.
    <p>Recarga la página para volver a intentarlo.</p>
  </div>
) : !canEdit ? (
  <div
    style={{
      padding: "120px 24px",
      textAlign: "center",
    }}
  >
    CARGANDO PROYECTO...
  </div>
) : selectedProject ===
  "objects-performance" ? (
  renderObjects()
) : selectedProject ===
  "portrait-studies" ? (
  renderPortraitStudies()
) : selectedProject ===
  "selected-faces" ? (
  renderSelectedFaces()
) : selectedProject ===
  "motorsport" ? (
  renderMotorsport()
) : (
  renderBodyLanguage()
)}

      {canEdit && picker !== null && (
        <div
          className="
            editorPicker
          "
        >
          <button
            type="button"
            className="
              editorPickerBackdrop
            "
            onClick={() =>
              setPicker(null)
            }
            aria-label="Cerrar"
          />

          <aside
            className="
              editorPickerPanel
            "
          >
            <header>
              <div>
                <span>
                  SELECT IMAGE
                </span>

                <h2>
                  {
                    picker ===
                    "hero"
                      ? "HERO"
                      : `IMAGE ${String(
                          picker + 1
                        ).padStart(
                          2,
                          "0"
                        )}`
                  }
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPicker(null)
                }
              >
                ×
              </button>
            </header>

            <div
              className="
                editorPickerSearch
              "
            >
              <input
                autoFocus
                value={search}
                onChange={(
                  event
                ) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="Buscar fotografía..."
              />
            </div>

            <div
              className="
                editorPickerGrid
              "
            >
              {filteredImages.map(
                (image) => (
                  <button
                    type="button"
                    key={image}
                    onClick={() =>
                      chooseImage(
                        image
                      )
                    }
                  >
                    <img
                      src={`/images/thumbs/${image.replace(
                        /\.(jpe?g|png|webp|avif)$/i,
                        ".webp"
                      )}`}
                      alt={image}
                      loading="lazy"
                      decoding="async"
                    />

                    <span>
                      {image}
                    </span>
                  </button>
                )
              )}
            </div>
          </aside>
        </div>
      )}

      {canEdit && editing !== null &&
        draft && (
          <div
            className="
              editorAdjust
            "
          >
            <button
              type="button"
              className="
                editorAdjustBackdrop
              "
              onClick={() => {
                setEditing(null);
                setDraft(null);
              }}
              aria-label="Cerrar"
            />

            <aside
              className="
                editorAdjustPanel
              "
            >
              <header>
                <div>
                  <span>
                    IMAGE PLACEMENT
                  </span>

                  <h2>
                    AJUSTAR ENCUADRE
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditing(null);
                    setDraft(null);
                  }}
                >
                  ×
                </button>
              </header>

              <div
                className="
                  editorAdjustPreview
                "
              >
                <div
                  className="
                    editorAdjustFrame
                  "
                >
                  <img
                    src={
                      draft.src
                    }
                    alt="Ajuste"
                    style={
                      imageStyle(
                        draft
                      )
                    }
                  />
                </div>
              </div>

              <div
                className="
                  editorAdjustControls
                "
              >
                <label>
                  <span>
                    POSICIÓN HORIZONTAL
                  </span>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={
                      draft.positionX
                    }
                    onChange={(
                      event
                    ) =>
                      setDraft({
                        ...draft,
                        positionX:
                          Number(
                            event
                              .target
                              .value
                          ),
                      })
                    }
                  />

                  <strong>
                    {Math.round(
                      draft.positionX
                    )}
                    %
                  </strong>
                </label>

                <label>
                  <span>
                    POSICIÓN VERTICAL
                  </span>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={
                      draft.positionY
                    }
                    onChange={(
                      event
                    ) =>
                      setDraft({
                        ...draft,
                        positionY:
                          Number(
                            event
                              .target
                              .value
                          ),
                      })
                    }
                  />

                  <strong>
                    {Math.round(
                      draft.positionY
                    )}
                    %
                  </strong>
                </label>

                <label>
                  <span>
                    ZOOM
                  </span>

                  <input
                    type="range"
                    min="1"
                    max="2"
                    step="0.01"
                    value={
                      draft.scale
                    }
                    onChange={(
                      event
                    ) =>
                      setDraft({
                        ...draft,
                        scale:
                          Number(
                            event
                              .target
                              .value
                          ),
                      })
                    }
                  />

                  <strong>
                    {draft.scale.toFixed(
                      2
                    )}
                    ×
                  </strong>
                </label>
              </div>

              <footer>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      positionX: 50,
                      positionY: 50,
                      scale: 1,
                    })
                  }
                >
                  RESTABLECER
                </button>

                <button
                  type="button"
                  onClick={
                    saveDraft
                  }
                >
                  GUARDAR ENCUADRE
                </button>
              </footer>
            </aside>
          </div>
        )}
    </main>
  );
}