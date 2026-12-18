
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

type PortraitData = {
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
      await readProject<PortraitData>(
        "portrait-studies"
      );

    const photos =
      Array.isArray(
        data.photos
      )
        ? data.photos.map(
            normalizeImage
          )
        : [];

    while (
      photos.length < 8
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
        photos.slice(0, 8),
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
          "/images/ALBA_27_10_2301356.jpg",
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
      ].map(
        (src) => ({
          src,
          positionX: 50,
          positionY: 50,
          scale: 1,
        })
      ),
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
      "PORTRAIT API GET ERROR:",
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
            .slice(0, 8)
            .map(
              normalizeImage
            )
        : [];

    while (
      photos.length < 8
    ) {
      photos.push(
        emptyImage()
      );
    }

    const project: PortraitData = {
      hero,
      photos,
    };

    await saveProject(
      "portrait-studies",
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
      "PORTRAIT API POST ERROR:",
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
