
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

type MotorsportData = {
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
  image: unknown
): ImagePlacement {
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

  if (
    typeof image === "string"
  ) {
    return {
      src: image,
      positionX: 50,
      positionY: 50,
      scale: 1,
    };
  }

  return emptyImage();
}

export async function GET(request: Request) {
  const unauthorized = requireAdmin(request);

  if (unauthorized) {
    return unauthorized;
  }

  try {
    const images =
      await getImages();

    let project: MotorsportData;

    try {
      const parsed =
        await readProject<MotorsportData>(
          "motorsport"
        );

      const loadedPhotos =
        Array.isArray(
          parsed?.photos
        )
          ? parsed.photos
          : [];

      project = {
        hero:
          normalizeImage(
            parsed?.hero
          ),

        photos: [
          ...loadedPhotos.map(
            normalizeImage
          ),

          ...Array.from(
            {
              length: Math.max(
                0,
                20 -
                  loadedPhotos.length
              ),
            },
            emptyImage
          ),
        ].slice(0, 20),
      };
    } catch (error) {
      // No ocultar errores de almacenamiento
      // en producción.
      if (
        process.env.VERCEL_ENV === "production"
      ) {
        throw error;
      }

      project = {
        hero: {
          src:
            "/images/MOTORSPORT-HERO.jpg",
          positionX: 50,
          positionY: 50,
          scale: 1,
        },

        photos: Array.from(
          {
            length: 20,
          },
          emptyImage
        ),
      };
    }

    return NextResponse.json({
      success: true,
      images,
      project,
    });
  } catch (error) {
    console.error(
      "MOTORSPORT API GET ERROR:",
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

export async function POST(
  request: Request
) {
  const unauthorized = requireAdmin(request);

  if (unauthorized) {
    return unauthorized;
  }

  try {
    const body =
      await request.json();

    const loadedPhotos =
      Array.isArray(
        body?.photos
      )
        ? body.photos
        : [];

    const project: MotorsportData = {
      hero:
        normalizeImage(
          body?.hero
        ),

      photos: [
        ...loadedPhotos.map(
          normalizeImage
        ),

        ...Array.from(
          {
            length: Math.max(
              0,
              20 -
                loadedPhotos.length
            ),
          },
          emptyImage
        ),
      ].slice(0, 20),
    };

    await saveProject(
      "motorsport",
      project
    );

    return NextResponse.json({
      success: true,
      project,
    });
  } catch (error) {
    console.error(
      "MOTORSPORT API POST ERROR:",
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
