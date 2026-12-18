
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const imagesDir = path.join(process.cwd(), "public", "images");
const thumbsDir = path.join(imagesDir, "thumbs");

const extensions = /\.(jpg|jpeg|png|webp|avif)$/i;

async function generateThumbnails() {
  await fs.mkdir(thumbsDir, { recursive: true });

  const files = await fs.readdir(imagesDir, {
    withFileTypes: true
  });

  const images = files
    .filter(file => file.isFile() && extensions.test(file.name));

  console.log(`Generando ${images.length} miniaturas...`);

  for (const file of images) {
    const input = path.join(imagesDir, file.name);

    const outputName = file.name.replace(
      extensions,
      ".webp"
    );

    const output = path.join(thumbsDir, outputName);

    try {
      await sharp(input)
        .rotate()
        .resize({
          width: 640,
          height: 640,
          fit: "inside",
          withoutEnlargement: true
        })
        .webp({
          quality: 76,
          effort: 4
        })
        .toFile(output);

      console.log(`✓ ${file.name}`);
    } catch (error) {
      console.error(`Error con ${file.name}:`, error);
    }
  }

  console.log("Miniaturas WebP generadas.");
}

generateThumbnails();
