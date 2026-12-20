"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Images } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { BASE_PATH } from "@/lib/asset";
import type { GalleryItem } from "@/lib/media";
import { FEATURED } from "@/config/gallery";
import { Mascot } from "@/components/mascot/Mascot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LightboxPortal, PhotoTile, usePhotoAlt } from "@/components/gallery/GalleryKit";
import { Cloud, Flower, Sparkle, Star } from "@/components/decor/Decor";

/** На главной — 8 фото на десктопе (4×2) и 6 на планшетах и телефонах. */
const DESKTOP_COUNT = 8;
const MOBILE_COUNT = 6;

/** Подборка для главной: фото из FEATURED по порядку, недостающие — первые по списку. */
function pickFeatured(photos: GalleryItem[]): GalleryItem[] {
  const byName = new Map(photos.map((p) => [p.name, p]));
  const picked = FEATURED.map((name) => byName.get(name)).filter((p): p is GalleryItem => !!p);
  for (const p of photos) {
    if (picked.length >= DESKTOP_COUNT) break;
    if (!picked.includes(p)) picked.push(p);
  }
  return picked.slice(0, DESKTOP_COUNT);
}

export function Gallery({ photos }: { photos: GalleryItem[] }) {
  const { t } = useI18n();
  const altOf = usePhotoAlt();
  const [open, setOpen] = useState<number | null>(null);
  const featured = useMemo(() => pickFeatured(photos), [photos]);

  if (photos.length === 0) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-zh overflow-hidden bg-sky-soft/60">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <Cloud className="absolute left-[30%] top-[4%] w-20 animate-drift" />
        <Cloud className="absolute bottom-[4%] right-[6%] w-24 animate-drift-slow" color="#fff4dc" shade="#fbe6b9" />
        <Flower className="absolute bottom-[8%] left-[3%] w-8 animate-sway" petal="#f5b041" center="#e99560" />
        <Star className="absolute right-[24%] top-[8%] w-5 animate-twinkle" />
        <Sparkle className="absolute left-[4%] top-[30%] w-4 animate-twinkle [animation-delay:2s]" color="#e99560" />
      </div>

      <div className="container-zh">
        <div className="flex items-end justify-between gap-4">
          <div>
            <SectionTitle kicker={t.gallery.kicker} title={t.gallery.title} color="#2c7fa8" wave="#91d5f5" id="gallery-title" />
            <Reveal delay={0.05}>
              <p className="lead-zh mt-2">{t.gallery.lead}</p>
            </Reveal>
          </div>
          <Mascot slot="gallery" alt={t.gallery.mascotAlt} className="w-[92px] shrink-0 sm:w-[110px] lg:w-[clamp(96px,17vh,150px)]" />
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-[clamp(14px,3vh,28px)] lg:grid-cols-4 lg:gap-[clamp(10px,2vh,20px)]">
          {featured.map((p, i) => (
            <Reveal as="li" key={p.src} delay={0.04 * i} y={14} className={i >= MOBILE_COUNT ? "hidden lg:block" : undefined}>
              <PhotoTile
                photo={p}
                frame={i}
                alt={altOf(p, photos.indexOf(p))}
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                onOpen={() => setOpen(i)}
                className="aspect-[4/3.3] lg:aspect-auto lg:h-[clamp(120px,23vh,240px)]"
              />
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-6 flex justify-center lg:mt-[clamp(14px,3vh,28px)]">
          <a
            href={`${BASE_PATH}/gallery/`}
            className="btn-zh group bg-white text-ink shadow-[inset_0_0_0_2.5px_#91d5f5,0_10px_22px_-14px_rgba(44,127,168,0.8)]"
          >
            <Images className="h-5 w-5 text-[#2c7fa8]" aria-hidden="true" />
            {t.gallery.all}
            <span className="rounded-full bg-sky-soft px-2 py-0.5 text-[0.85rem] font-black text-[#2c7fa8]">{photos.length}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <LightboxPortal photos={featured} open={open} setOpen={setOpen} />
    </section>
  );
}
