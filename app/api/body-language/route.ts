
import { NextResponse } from "next/server";
import { requireAdmin } from "@/app/lib/adminAuth";
import { readProject, saveProject } from "@/app/lib/projectStorage";
import { getImages } from "@/app/lib/imageCatalog";

const emptyImage = () => ({
  src: "",
  positionX: 50,
  positionY: 50,
  scale: 1
});

const normalizeImage = (
  value: unknown
) => {
  if (typeof value === "string") {
    return {
      ...emptyImage(),
      src: value
    };
  }

  if (
    value &&
    typeof value === "object"
  ) {
    const image =
      value as Record<string, unknown>;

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
          : 1
    };
  }

  return emptyImage();
};

async function getProject() {
  try {
    const raw =
      await readProject<{
        hero?: unknown;
        photos?: unknown[];
      }>("body-language");

    const photos =
      Array.isArray(raw.photos)
        ? raw.photos
        : [];

    return {
      hero:
        normalizeImage(
          raw.hero
        ),

      photos:
        Array.from(
          {
            length: 12
          },
          (_, index) =>
            normalizeImage(
              photos[index]
            )
        )
    };
  } catch (error) {
    // En producción no ocultamos errores
    // de conexión con Vercel Blob.
    if (
      process.env.VERCEL_ENV === "production"
    ) {
      throw error;
    }

    return {
      hero:
        normalizeImage(
          "/images/HECTOR_10_9_2300501.jpg"
        ),

      photos: [
        "/images/SOFI_12_09_2300142.jpg",
        "/images/HECTOR_10_9_2300059.jpg",
        "/images/SOFI_12_09_2300220.jpg",
        "/images/VICKY_14_05_2301945.jpg",
        "/images/HECTOR_10_9_2300463.jpg",
        "/images/VICKY_14_05_2302008.jpg",
        "/images/SOFI_12_09_2300859.jpg",
        "/images/VICKY_14_05_2302021.jpg",
        "/images/HECTOR_10_9_2300474.jpg",
        "/images/VICKY_14_05_2302055.jpg",
        "/images/VICKY_14_05_2302090.jpg",
        "/images/VICKY_14_05_2302132.jpg"
      ].map(normalizeImage)
    };
  }
}

export async function GET(request: Request) {
  const unauthorized = requireAdmin(request);

  if (unauthorized) {
    return unauthorized;
  }

  try {
    return NextResponse.json({
      images:
        await getImages(),

      project:
        await getProject()
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "No se pudo cargar Body Language."
      },
      {
        status: 500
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

    const rawPhotos =
      Array.isArray(body.photos)
        ? body.photos
        : [];

    const project = {
      hero:
        normalizeImage(
          body.hero
        ),

      photos:
        Array.from(
          {
            length: 12
          },
          (_, index) =>
            normalizeImage(
              rawPhotos[index]
            )
        )
    };

    await saveProject(
      "body-language",
      project
    );

    return NextResponse.json({
      success: true,
      project
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error:
          "No se pudieron guardar los cambios."
      },
      {
        status: 500
      }
    );
  }
}
