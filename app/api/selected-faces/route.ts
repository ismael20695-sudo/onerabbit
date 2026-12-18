
import { NextResponse } from "next/server";
import { requireAdmin } from "@/app/lib/adminAuth";
import { readProject, saveProject } from "@/app/lib/projectStorage";
import { getImages } from "@/app/lib/imageCatalog";

type ImagePlacement = {
  src: string;
  positionX: number;
  positionY: number;
  scale: number;
};

type SelectedFacesData = {
  hero: ImagePlacement;
  photos: ImagePlacement[];
};

function emptyImage(): ImagePlacement {
  return {
    src: "",
    positionX: 50,
    positionY: 50,
    scale: 1,
  };
}

function normalizeImage(
  value: unknown
): ImagePlacement {
  if (
    value &&
    typeof value === "object"
  ) {
    const image =
      value as Partial<ImagePlacement>;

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

  return emptyImage();
}

async function getProject() {
  try {
    const data =
      await readProject<SelectedFacesData>(
        "selected-faces"
      );

    const photos =
      Array.isArray(data.photos)
        ? data.photos.map(
            normalizeImage
          )
        : [];

    while (
      photos.length < 11
    ) {
      photos.push(
        emptyImage()
      );
    }

    return {
      hero:
        normalizeImage(
          data.hero
        ),

      photos:
        photos.slice(0, 11),
    };
  } catch (error) {
    // No ocultar errores de almacenamiento
    // en producción.
    if (
      process.env.VERCEL_ENV === "production"
    ) {
      throw error;
    }

    return {
      hero: {
        src:
          "/images/ENCINA_11_04_2200401_1.jpg",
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
  }
}

export async function GET(request: Request) {
  const unauthorized = requireAdmin(request);

  if (unauthorized) {
    return unauthorized;
  }

  try {
    const images =
      await getImages();

    const project =
      await getProject();

    return NextResponse.json(
      {
        success: true,
        images,
        project,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "SELECTED FACES API GET ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "No se pudieron cargar las imágenes.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin(request);

  if (unauthorized) {
    return unauthorized;
  }

  try {
    const body =
      await request.json();

    const hero =
      normalizeImage(
        body?.hero
      );

    const photos =
      Array.isArray(
        body?.photos
      )
        ? body.photos
            .slice(0, 11)
            .map(
              normalizeImage
            )
        : [];

    while (
      photos.length < 11
    ) {
      photos.push(
        emptyImage()
      );
    }

    const project: SelectedFacesData = {
      hero,
      photos,
    };

    await saveProject(
      "selected-faces",
      project
    );

    return NextResponse.json(
      {
        success: true,
        project,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "SELECTED FACES API POST ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "No se pudieron guardar los cambios.",
      },
      {
        status: 500,
      }
    );
  }
}
