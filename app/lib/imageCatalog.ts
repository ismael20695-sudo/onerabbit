
import fs from "fs/promises";
import path from "path";
import imageManifest from "@/app/data/image-manifest.json";

const imagesDirectory = path.join(
  process.cwd(),
  "public",
  "images"
);

export async function getImages(): Promise<string[]> {
  const files =
    process.env.VERCEL === "1"
      ? imageManifest.map((src) =>
          src.replace(/^\/images\//, "")
        )
      : await fs.readdir(imagesDirectory);

  return files
    .filter((file) =>
      /\.(jpg|jpeg|png|webp|avif)$/i.test(file)
    )
    .sort((a, b) =>
      a.localeCompare(b, undefined, {
        numeric: true
      })
    );
}
