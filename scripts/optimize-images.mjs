// Создаёт облегчённые WebP-копии фотографий (480 / 960 / 1600 px по ширине) в public/images/optimized/.
// Оригиналы не изменяются и остаются запасным вариантом для старых браузеров.
// Запускается автоматически перед `npm run build` (prebuild). Уже готовые файлы не пересоздаются.
// Если библиотека sharp недоступна, шаг пропускается — сайт соберётся с оригинальными JPEG.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const OUT_DIR = path.join(PUBLIC_DIR, "images", "optimized");
const SOURCE_DIRS = ["images/gallery", "images/hero"];
const IMAGE_EXT = [".png", ".jpg", ".jpeg", ".webp"];
const WIDTHS = [480, 960, 1600];
const QUALITY = 80;

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("[optimize-images] sharp не найден — оптимизация пропущена, используются оригиналы.");
  process.exit(0);
}

let created = 0;
let skipped = 0;
for (const dir of SOURCE_DIRS) {
  const abs = path.join(PUBLIC_DIR, dir);
  if (!fs.existsSync(abs)) continue;
  for (const file of fs.readdirSync(abs)) {
    if (file.startsWith(".") || !IMAGE_EXT.includes(path.extname(file).toLowerCase())) continue;
    const src = path.join(abs, file);
    const srcTime = fs.statSync(src).mtimeMs;
    const base = path.join(OUT_DIR, path.basename(dir), path.parse(file).name);
    const meta = await sharp(src).rotate().metadata();
    const rotated = meta.orientation !== undefined && meta.orientation >= 5;
    const width = rotated ? meta.height : meta.width;
    // Без увеличения: только ширины меньше оригинала, плюс сама ширина оригинала (не больше 1600).
    const targets = [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, WIDTHS.at(-1))])];
    fs.mkdirSync(path.dirname(base), { recursive: true });
    for (const w of targets) {
      const out = `${base}-${w}.webp`;
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= srcTime) {
        skipped++;
        continue;
      }
      await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5 }).toFile(out);
      created++;
    }
  }
}
console.log(`[optimize-images] создано: ${created}, без изменений: ${skipped}`);
