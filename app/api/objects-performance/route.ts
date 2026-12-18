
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

type ObjectsData = {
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
      await readProject<ObjectsData>(
        "objects-performance"
      );

    const photos =
      Array.isArray(data.photos)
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
          "/images/2_Adizero.jpg",
        positionX: 50,
        positionY: 50,
        scale: 1,
      },

      photos:
        Array.from(
          {
            length: 8,
          },
          () =>
            emptyImage()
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
      "OBJECTS API GET ERROR:",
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

    const project: ObjectsData = {
      hero,
      photos,
    };

    await saveProject(
      "objects-performance",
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
      "OBJECTS API POST ERROR:",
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
