"use client";

import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { fill, useI18n } from "@/lib/i18n";
import { BASE_PATH } from "@/lib/asset";
import type { GalleryItem } from "@/lib/media";
import { GALLERY_CATEGORIES, type GalleryCategory } from "@/config/gallery";
import { Mascot } from "@/components/mascot/Mascot";
import { Reveal } from "@/components/ui/Reveal";
import { WavyLine, Cloud, Flower, Sparkle, Star } from "@/components/decor/Decor";
import { LightboxPortal, PhotoTile, usePhotoAlt } from "./GalleryKit";

type Filter = "all" | GalleryCategory;

const CHIP_COLORS: Record<Filter, string> = {
  all: "#91D5F5",
  lessons: "#F5B041",
  creativity: "#E99560",
  holidays: "#8CCB87",
  interior: "#67C8C7",
};
const CHIP_SHAPES = ["rounded-[18px_26px_20px_28px]", "rounded-[26px_18px_28px_20px]", "rounded-[22px_28px_18px_24px]"];

/** Страница «Все фотографии»: фильтр по категориям, сетка в фигурных рамках, полноэкранный просмотр. */
export function GalleryPage({ photos }: { photos: GalleryItem[] }) {
  const { t } = useI18n();
  const altOf = usePhotoAlt();
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);

  const filters = useMemo<Filter[]>(() => ["all", ...GALLERY_CATEGORIES.filter((c) => photos.some((p) => p.category === c))], [photos]);
  const visible = useMemo(() => (filter === "all" ? photos : photos.filter((p) => p.category === filter)), [photos, filter]);
  const countOf = (f: Filter) => (f === "all" ? photos.length : photos.filter((p) => p.category === f).length);

  return (
    <section aria-labelledby="gallery-page-title" className="relative isolate min-h-[70vh] overflow-hidden bg-sky-soft/60 pb-16 pt-6 lg:pb-20 lg:pt-8">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <Cloud className="absolute left-[34%] top-[2%] w-20 animate-drift" />
        <Cloud className="absolute right-[4%] top-[40%] hidden w-24 animate-drift-slow lg:block" color="#fff4dc" shade="#fbe6b9" />
        <Flower className="absolute bottom-[3%] left-[2%] w-8 animate-sway" petal="#f5b041" center="#e99560" />
        <Star className="absolute right-[26%] top-[5%] w-5 animate-twinkle" />
        <Sparkle className="absolute left-[3%] top-[34%] w-4 animate-twinkle [animation-delay:2s]" color="#e99560" />
      </div>

      <div className="container-zh">
        <a
          href={`${BASE_PATH}/#gallery`}
          className="group inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-2 text-[0.9rem] font-extrabold text-ink shadow-[inset_0_0_0_2px_#d8f0fc] transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          {t.galleryPage.back}
        </a>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="kicker-zh" style={{ color: "#2c7fa8" }}>
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky" aria-hidden="true" />
              {t.gallery.kicker}
            </p>
            <h1 id="gallery-page-title" className="h-section mt-1.5 text-balance text-ink">
              {t.galleryPage.title}
            </h1>
            <WavyLine className="mt-2 h-3 w-24" color="#91d5f5" />
            <p className="lead-zh mt-2 max-w-2xl">{t.galleryPage.lead}</p>
          </div>
          <Mascot slot="gallery" alt={t.gallery.mascotAlt} className="w-[92px] shrink-0 sm:w-[110px] lg:w-[140px]" />
        </div>

        {filters.length > 2 && (
          <div role="group" aria-label={t.galleryPage.filters} className="mt-5 flex flex-wrap gap-2 lg:mt-6">
            {filters.map((f, i) => {
              const on = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={on}
                  className={`inline-flex min-h-[42px] items-center gap-2 px-4 py-1.5 text-[0.92rem] font-extrabold text-ink transition-all ${CHIP_SHAPES[i % CHIP_SHAPES.length]} ${
                    on ? "scale-105 shadow-[0_8px_18px_-10px_rgba(52,69,74,0.6)]" : "bg-white/85 hover:bg-white"
                  }`}
                  style={on ? { background: CHIP_COLORS[f] } : undefined}
                >
                  {!on && <span className="h-2.5 w-2.5 rounded-full" style={{ background: CHIP_COLORS[f] }} aria-hidden="true" />}
                  {t.galleryPage.categories[f]}
                  <span className={`text-[0.8rem] font-black ${on ? "text-ink" : "text-ink-soft"}`}>{countOf(f)}</span>
                </button>
              );
            })}
          </div>
        )}

        <p className="sr-only" aria-live="polite">
          {fill(t.galleryPage.count, { n: visible.length })}
        </p>

        <ul key={filter} className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-5 lg:mt-8 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-6">
          {visible.map((p, i) => {
            const n = photos.indexOf(p);
            return (
              <Reveal as="li" key={p.src} delay={0.03 * (i % 8)} y={14}>
                <PhotoTile
                  photo={p}
                  frame={n}
                  alt={altOf(p, n)}
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                  onOpen={() => setOpen(i)}
                  className="aspect-[4/3.3]"
                />
              </Reveal>
            );
          })}
        </ul>
      </div>

      <LightboxPortal photos={visible} open={open} setOpen={setOpen} />
    </section>
  );
}
