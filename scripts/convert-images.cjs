const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, '..', 'public', 'images', 'brand');
const sources = [
  '7538caff5_dadpic.png',
  '60510be2f_image.png',
  '1be73792d_image.png',
];

(async () => {
  for (const src of sources) {
    const srcPath = path.join(imagesDir, src);
    if (!fs.existsSync(srcPath)) {
      console.log(`SKIP ${src}: not found`);
      continue;
    }
    const base = path.join(imagesDir, src.replace(/\.png$/i, ''));
    const metadata = await sharp(srcPath).metadata();
    console.log(`${src}: ${metadata.width}x${metadata.height}`);

    // WebP: quality 85, lossless false
    await sharp(srcPath).webp({ quality: 85, effort: 4 }).toFile(`${base}.webp`);
    console.log(`  -> ${path.basename(base)}.webp`);

    // AVIF: quality 85
    await sharp(srcPath).avif({ quality: 85, effort: 4 }).toFile(`${base}.avif`);
    console.log(`  -> ${path.basename(base)}.avif`);
  }
  console.log('Done.');
})();
