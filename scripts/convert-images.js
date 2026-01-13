const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Source folder containing original assets (attached_assets)
const srcDir = path.resolve(__dirname, '..', 'attached_assets');
// Destination public assets folder
const outDir = path.resolve(__dirname, '..', 'client', 'public', 'assets');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function convertFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const base = path.basename(filePath, ext);
  const input = path.join(srcDir, filePath);

  try {
    const webpOut = path.join(outDir, `${base}.webp`);
    const avifOut = path.join(outDir, `${base}.avif`);

    await sharp(input).resize({ width: 1200 }).webp({ quality: 80 }).toFile(webpOut);
    await sharp(input).resize({ width: 1200 }).avif({ quality: 50 }).toFile(avifOut);
    console.log(`Converted ${filePath} -> ${webpOut}, ${avifOut}`);
  } catch (err) {
    console.error('Failed to convert', filePath, err);
  }
}

async function run() {
  const files = fs.readdirSync(srcDir).filter(f => /\.(png|jpg|jpeg)$/i.test(f));
  for (const f of files) {
    // skip sprite sheets or other non-photo assets if needed
    await convertFile(f);
  }
}

run();
