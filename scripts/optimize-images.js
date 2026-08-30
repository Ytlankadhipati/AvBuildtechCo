import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

async function optimizeImages() {
  console.log('--- Starting Image & Asset Optimization ---');

  // 1. Optimize public/14.png and generate public/14.webp
  const public14Png = path.join(rootDir, 'public', '14.png');
  const public14Webp = path.join(rootDir, 'public', '14.webp');

  if (fs.existsSync(public14Png)) {
    const origSize = fs.statSync(public14Png).size;
    console.log(`Original public/14.png size: ${(origSize / 1024).toFixed(1)} KB`);

    // Create high-quality WebP
    await sharp(public14Png)
      .webp({ quality: 90, effort: 6 })
      .toFile(public14Webp);

    const webpSize = fs.statSync(public14Webp).size;
    console.log(`Generated public/14.webp size: ${(webpSize / 1024).toFixed(1)} KB`);

    // Re-compress PNG in place
    const pngBuffer = await sharp(public14Png)
      .png({ quality: 85, compressionLevel: 9, effort: 10 })
      .toBuffer();
    fs.writeFileSync(public14Png, pngBuffer);
    console.log(`Compressed public/14.png size: ${(pngBuffer.length / 1024).toFixed(1)} KB`);
  }

  // 2. Optimize src/assets/14.png
  const src14Png = path.join(rootDir, 'src', 'assets', '14.png');
  if (fs.existsSync(src14Png)) {
    const origSize = fs.statSync(src14Png).size;
    console.log(`Original src/assets/14.png size: ${(origSize / 1024).toFixed(1)} KB`);

    const pngBuffer = await sharp(src14Png)
      .png({ quality: 85, compressionLevel: 9, effort: 10 })
      .toBuffer();
    fs.writeFileSync(src14Png, pngBuffer);
    console.log(`Compressed src/assets/14.png size: ${(pngBuffer.length / 1024).toFixed(1)} KB`);
  }

  // 3. Generate dedicated 1200x630 Open Graph preview image (og-image.jpg and og-image.webp)
  const heroWideImg = path.join(rootDir, 'src', 'assets', 'hero_architectural_villa_wide.jpg');
  const publicOgJpg = path.join(rootDir, 'public', 'og-image.jpg');
  const publicOgWebp = path.join(rootDir, 'public', 'og-image.webp');

  if (fs.existsSync(heroWideImg)) {
    // Generate 1200x630 cropped hero
    await sharp(heroWideImg)
      .resize(1200, 630, { fit: 'cover', position: 'center' })
      .jpeg({ quality: 85, progressive: true })
      .toFile(publicOgJpg);
    console.log(`Generated public/og-image.jpg (1200x630): ${(fs.statSync(publicOgJpg).size / 1024).toFixed(1)} KB`);

    await sharp(heroWideImg)
      .resize(1200, 630, { fit: 'cover', position: 'center' })
      .webp({ quality: 85 })
      .toFile(publicOgWebp);
    console.log(`Generated public/og-image.webp (1200x630): ${(fs.statSync(publicOgWebp).size / 1024).toFixed(1)} KB`);
  }

  // 4. Optimize all JPG/PNG in src/assets
  const assetsDir = path.join(rootDir, 'src', 'assets');
  const files = fs.readdirSync(assetsDir);

  for (const file of files) {
    if (file === '14.png') continue;
    const filePath = path.join(assetsDir, file);
    const stat = fs.statSync(filePath);

    if (stat.isFile() && (file.endsWith('.jpg') || file.endsWith('.jpeg'))) {
      const origKb = stat.size / 1024;
      if (origKb > 200) {
        // Compress JPEG in place with high visual fidelity
        const compressedBuffer = await sharp(filePath)
          .jpeg({ quality: 82, progressive: true, mozjpeg: true })
          .toBuffer();

        // Only overwrite if it saved size
        if (compressedBuffer.length < stat.size) {
          fs.writeFileSync(filePath, compressedBuffer);
          console.log(`Optimized ${file}: ${origKb.toFixed(1)} KB -> ${(compressedBuffer.length / 1024).toFixed(1)} KB`);
        }
      }
    }
  }

  console.log('--- Image Optimization Complete ---');
}

optimizeImages().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
