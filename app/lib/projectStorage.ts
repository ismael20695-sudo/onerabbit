
import fs from "fs/promises";
import path from "path";
import { get, put } from "@vercel/blob";

type ProjectName =
  | "body-language"
  | "objects-performance"
  | "portrait-studies"
  | "selected-faces"
  | "motorsport";

const dataDirectory = path.join(
  process.cwd(),
  "app",
  "data"
);

function useBlob() {
  return process.env.VERCEL_ENV === "production";
}

export async function readProject<T>(
  project: ProjectName
): Promise<T> {
  const filename = `${project}.json`;

  if (useBlob()) {
    const blob = await get(filename, {
      access: "private",
      useCache: false,
    });

    if (blob?.statusCode === 200) {
      return (await new Response(
        blob.stream
      ).json()) as T;
    }

    if (blob !== null) {
      throw new Error(
        `No se pudo leer ${filename}`
      );
    }
  }

  const file = await fs.readFile(
    path.join(dataDirectory, filename),
    "utf8"
  );

  return JSON.parse(file) as T;
}

export async function saveProject<T>(
  project: ProjectName,
  data: T
): Promise<void> {
  const filename = `${project}.json`;

  const json = JSON.stringify(
    data,
    null,
    2
  );

  if (useBlob()) {
    await put(filename, json, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
    });

    return;
  }

  if (process.env.VERCEL === "1") {
    throw new Error(
      "Guardado deshabilitado en Preview."
    );
  }

  await fs.mkdir(dataDirectory, {
    recursive: true,
  });

  await fs.writeFile(
    path.join(dataDirectory, filename),
    json,
    "utf8"
  );
}
