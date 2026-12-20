// Серверные хелперы: во время сборки находят реальные файлы в /public.
// Облегчённые WebP-копии (public/images/optimized, см. scripts/optimize-images.mjs) подключаются через srcSet.
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { assetUrl } from "./asset";
import { GALLERY_INFO, type GalleryCategory } from "@/config/gallery";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGE_EXT = [".png", ".jpg", ".jpeg", ".webp", ".avif"];
const VIDEO_EXT = [".mp4", ".webm", ".mov"];

export interface ImageAsset {
  /** Оригинал (JPEG/PNG) — запасной вариант для браузеров без WebP. */
  src: string;
  width: number;
  height: number;
  /** WebP-варианты разной ширины: "…-480.webp 480w, …-960.webp 960w, …". */
  webpSrcSet?: string;
  /** Самый крупный WebP-вариант — для полноэкранного просмотра. */
  webpFull?: string;
  /** Имя файла без расширения (image1, main-page…). */
  name: string;
}
export interface VideoAsset {
  src: string;
  mime: string;
}

const toSrc = (rel: string) => assetUrl(rel.split(path.sep).map(encodeURIComponent).join("/"));

const OPTIMIZED_DIR = path.join("images", "optimized");

/** WebP-копии файла: images/optimized/<папка>/<имя>-<ширина>.webp, по возрастанию ширины. */
function findWebpVariants(rel: string): { w: number; rel: string }[] {
  const folder = path.basename(path.dirname(rel));
  const name = path.parse(rel).name;
  const dir = path.join(PUBLIC_DIR, OPTIMIZED_DIR, folder);
  if (!fs.existsSync(dir)) return [];
  const re = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-(\\d+)\\.webp$`);
  return fs
    .readdirSync(dir)
    .map((f) => ({ m: f.match(re), f }))
    .filter((x): x is { m: RegExpMatchArray; f: string } => x.m !== null)
    .map(({ m, f }) => ({ w: Number(m[1]), rel: path.join(OPTIMIZED_DIR, folder, f) }))
    .sort((a, b) => a.w - b.w);
}

function readImage(rel: string): ImageAsset | null {
  const abs = path.join(PUBLIC_DIR, rel);
  if (!fs.existsSync(abs)) return null;
  try {
    const { width, height, orientation } = imageSize(fs.readFileSync(abs));
    if (!width || !height) return null;
    const rotated = orientation !== undefined && orientation >= 5; // EXIF-поворот фото с телефона
    const webp = findWebpVariants(rel);
    return {
      src: toSrc(rel),
      width: rotated ? height : width,
      height: rotated ? width : height,
      name: path.parse(rel).name,
      ...(webp.length > 0 && {
        webpSrcSet: webp.map((v) => `${toSrc(v.rel)} ${v.w}w`).join(", "),
        webpFull: toSrc(webp[webp.length - 1].rel),
      }),
    };
  } catch {
    return null;
  }
}

/** Ищет base + расширение в нескольких папках (пути относительно /public). */
function findFile(base: string, exts: string[], dirs: string[]): string | null {
  for (const dir of dirs) {
    for (const ext of exts) {
      for (const e of [ext, ext.toUpperCase()]) {
        const rel = path.join(dir, base + e);
        if (fs.existsSync(path.join(PUBLIC_DIR, rel))) return rel;
      }
    }
  }
  return null;
}

const HERO_DIRS = ["images/hero", "images/gallery", "images", ""];
/** Фото главного экрана и «О нас» лежат рядом с галереей, но в неё не попадают. */
const isHeroFile = (file: string) => /^main-page\d*$/i.test(path.parse(file).name);

/** Фото главного экрана: main-page.jpeg (или .jpg/.png/.webp). */
export function getHeroImage(): ImageAsset | null {
  const f = findFile("main-page", IMAGE_EXT, HERO_DIRS);
  return f ? readImage(f) : null;
}

/** Дополнительное видео главного экрана: main-page2.mp4 / .webm / .mov. */
export function getHeroVideo(): VideoAsset | null {
  const f = findFile("main-page2", VIDEO_EXT, HERO_DIRS);
  if (!f) return null;
  const ext = path.extname(f).toLowerCase();
  return { src: toSrc(f), mime: ext === ".webm" ? "video/webm" : ext === ".mov" ? "video/quicktime" : "video/mp4" };
}

/** Фото для раздела «О нас»: main-page2.jpeg (или about.jpg/.png). */
export function getAboutImage(): ImageAsset | null {
  const f = findFile("main-page2", IMAGE_EXT, HERO_DIRS) ?? findFile("about", IMAGE_EXT, HERO_DIRS);
  return f ? readImage(f) : null;
}

export const MASCOT_FILES = ["hero", "about", "groups", "nutrition", "gallery", "parents", "documents", "contacts"] as const;
export type MascotName = (typeof MASCOT_FILES)[number];

/** PNG-маскоты с прозрачным фоном из public/images/mascots/<имя>.png. */
export function getMascots(): Partial<Record<MascotName, string>> {
  const out: Partial<Record<MascotName, string>> = {};
  for (const name of MASCOT_FILES) {
    const f = findFile(name, [".png", ".webp", ".svg"], ["images/mascots"]);
    if (f) out[name] = toSrc(f);
  }
  return out;
}

/** Фотографии из public/images/gallery, отсортированные по имени файла. */
export function getGalleryPhotos(): ImageAsset[] {
  const dir = path.join(PUBLIC_DIR, "images", "gallery");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith(".") && !isHeroFile(f) && IMAGE_EXT.includes(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => readImage(path.join("images", "gallery", f)))
    .filter((x): x is ImageAsset => x !== null);
}

export interface GalleryItem extends ImageAsset {
  category: GalleryCategory | null;
  alt: { kk: string; ru: string } | null;
}

/** Фото галереи с категориями и подписями из config/gallery.ts. */
export function getGalleryItems(): GalleryItem[] {
  return getGalleryPhotos().map((p) => {
    const info = GALLERY_INFO[p.name];
    return { ...p, category: info?.category ?? null, alt: info?.alt ?? null };
  });
}
