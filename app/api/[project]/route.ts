
import { NextResponse } from "next/server";
import { requireAdmin } from "@/app/lib/adminAuth";
import { readProject, saveProject } from "@/app/lib/projectStorage";
import { getImages } from "@/app/lib/imageCatalog";

const PROJECTS = {
  "body-language": 12,
  "objects-performance": 8,
  "portrait-studies": 8,
  "selected-faces": 11,
  "motorsport": 20,
} as const;

type ProjectName = keyof typeof PROJECTS;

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

type RouteContext = {
  params: Promise<{
    project: string;
  }>;
};

function isProjectName(
  value: string
): value is ProjectName {
  return Object.prototype.hasOwnProperty.call(
    PROJECTS,
    value
  );
}

function isValidImage(
  value: unknown,
  images: string[]
): value is ImagePlacement {
  if (
    !value ||
    typeof value !== "object"
  ) {
    return false;
  }

  const image =
    value as Partial<ImagePlacement>;

  return (
    typeof image.src === "string" &&
    (
      image.src === "" ||
      images.includes(
        image.src.replace(/^\/images\//, "")
      ) &&
      image.src.startsWith("/images/")
    ) &&
    typeof image.positionX === "number" &&
    Number.isFinite(image.positionX) &&
    typeof image.positionY === "number" &&
    Number.isFinite(image.positionY) &&
    typeof image.scale === "number" &&
    Number.isFinite(image.scale) &&
    image.scale > 0
  );
}

function isValidProject(
  value: unknown,
  photoCount: number,
  images: string[]
): value is ProjectData {
  if (
    !value ||
    typeof value !== "object"
  ) {
    return false;
  }

  const project =
    value as Partial<ProjectData>;

  return (
    isValidImage(project.hero, images) &&
    Array.isArray(project.photos) &&
    project.photos.length === photoCount &&
    project.photos.every(
      (image) =>
        isValidImage(image, images)
    )
  );
}

export async function GET(
  request: Request,
  context: RouteContext
) {
  const unauthorized =
    requireAdmin(request);

  if (unauthorized) {
    return unauthorized;
  }

  const { project } =
    await context.params;

  if (!isProjectName(project)) {
    return NextResponse.json(
      {
        success: false,
        error: "Proyecto no encontrado.",
      },
      { status: 404 }
    );
  }

  try {
    const images = await getImages();

    const data =
      await readProject<ProjectData>(
        project
      );

    if (
      !isValidProject(
        data,
        PROJECTS[project],
        images
      )
    ) {
      throw new Error(
        "Datos del proyecto incompletos o inválidos."
      );
    }

    return NextResponse.json(
      {
        success: true,
        images,
        project: data,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error(
      "PROJECT API GET ERROR:",
      project,
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "No se pudo cargar el proyecto.",
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  context: RouteContext
) {
  const unauthorized =
    requireAdmin(request);

  if (unauthorized) {
    return unauthorized;
  }

  const { project } =
    await context.params;

  if (!isProjectName(project)) {
    return NextResponse.json(
      {
        success: false,
        error: "Proyecto no encontrado.",
      },
      { status: 404 }
    );
  }

  const contentType =
    request.headers.get("content-type");

  if (
    contentType
      ?.split(";")[0]
      .trim()
      .toLowerCase() !== "application/json"
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "Formato no permitido.",
      },
      { status: 415 }
    );
  }

  if (
    request.headers.get("sec-fetch-site") ===
    "cross-site"
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "Solicitud no permitida.",
      },
      { status: 403 }
    );
  }

  try {
    const data =
      await request.json();

    const images =
      await getImages();

    if (
      !isValidProject(
        data,
        PROJECTS[project],
        images
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Los datos del proyecto no son válidos.",
        },
        { status: 400 }
      );
    }

    await saveProject(
      project,
      data
    );

    return NextResponse.json(
      {
        success: true,
        project: data,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error(
      "PROJECT API POST ERROR:",
      project,
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "No se pudieron guardar los cambios.",
      },
      { status: 500 }
    );
  }
}
