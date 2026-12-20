"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Maximize, Minimize, X } from "lucide-react";
import { fill, useI18n } from "@/lib/i18n";
import { useUi } from "@/lib/ui";
import type { GalleryItem } from "@/lib/media";
import { Photo } from "@/components/ui/Photo";

/** Чередующиеся креативные рамки фотографий. */
export const FRAMES = ["clip-blob-a", "clip-arch", "clip-blob-c", "clip-cloud", "clip-blob-b", "clip-flower", "clip-drop", "clip-wavy"];
export const FRAME_BG = ["#FDE7B8", "#CDEEEE", "#FBDCC6", "#D8F0FC", "#D9EFD6", "#FDE7B8", "#CDEEEE", "#FBDCC6"];

/** Подпись фото на текущем языке (или «Фото №n», если подписи нет). */
export function usePhotoAlt() {
  const { t, lang } = useI18n();
  return useCallback((p: GalleryItem, n: number) => p.alt?.[lang] ?? fill(t.gallery.photoAlt, { n: n + 1 }), [lang, t]);
}

/** Фото в фигурной рамке с цветной «тенью»; по клику открывается полноэкранный просмотр. */
export function PhotoTile({
  photo,
  frame,
  alt,
  sizes,
  onOpen,
  className = "",
}: {
  photo: GalleryItem;
  frame: number;
  alt: string;
  sizes: string;
  onOpen: () => void;
  className?: string;
}) {
  const { t } = useI18n();
  const clip = FRAMES[frame % FRAMES.length];
  return (
    <button type="button" onClick={onOpen} aria-label={`${t.gallery.open}: ${alt}`} className={`group relative block w-full ${className}`}>
      <span className={`${clip} absolute inset-0 translate-x-1.5 translate-y-2`} style={{ background: FRAME_BG[frame % FRAME_BG.length] }} aria-hidden="true" />
      <span className={`${clip} absolute inset-0 overflow-hidden bg-white`}>
        <Photo
          photo={photo}
          alt={alt}
          sizes={sizes}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </span>
      <span
        className="absolute bottom-[12%] right-[12%] flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white/95 text-ink opacity-0 shadow transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
        aria-hidden="true"
      >
        <Expand className="h-4 w-4" />
      </span>
    </button>
  );
}

function useFullscreen(ref: React.RefObject<HTMLElement | null>) {
  const [supported, setSupported] = useState(false);
  const [active, setActive] = useState(false);
  useEffect(() => {
    setSupported(typeof document !== "undefined" && !!document.fullscreenEnabled);
    const onChange = () => setActive(document.fullscreenElement === ref.current && !!ref.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [ref]);
  const toggle = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else ref.current?.requestFullscreen?.().catch(() => {});
  }, [ref]);
  return { supported, active, toggle };
}

function Lightbox({ photos, index, onClose, onIndex }: { photos: GalleryItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { t } = useI18n();
  const altOf = usePhotoAlt();
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<number | null>(null);
  const [dir, setDir] = useState(0);
  const fs = useFullscreen(rootRef);
  const n = photos.length;
  const go = useCallback(
    (d: number) => {
      setDir(d);
      onIndex((index + d + n) % n);
    },
    [index, n, onIndex],
  );

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Заранее загружаем соседние фото — листание без задержек.
  useEffect(() => {
    if (n < 2) return;
    for (const d of [1, -1]) {
      const p = photos[(index + d + n) % n];
      const img = new Image();
      img.src = p.webpFull ?? p.src;
    }
  }, [index, n, photos]);

  const photo = photos[index];
  const alt = altOf(photo, index);
  const roundBtn = "flex h-12 w-12 items-center justify-center rounded-full transition-transform";
  return (
    <motion.div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1f2b2e]/92 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <motion.div
          key={photo.src}
          className="flex max-h-full max-w-full items-center justify-center"
          onClick={(e) => e.stopPropagation()}
          initial={reduce ? false : { opacity: 0, x: dir * 60, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -60, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Photo
            photo={photo}
            alt={alt}
            sizes="100vw"
            priority
            className={`h-auto w-auto max-w-full rounded-[28px] object-contain shadow-2xl ${
              fs.active ? "max-h-[calc(100svh-96px)]" : "max-h-[calc(100svh-150px)] sm:max-h-[calc(100svh-130px)]"
            }`}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute right-3 top-3 flex gap-2 sm:right-5 sm:top-5">
        {fs.supported && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              fs.toggle();
            }}
            aria-label={fs.active ? t.gallery.exitFullscreen : t.gallery.fullscreen}
            title={fs.active ? t.gallery.exitFullscreen : t.gallery.fullscreen}
            className={`${roundBtn} bg-white/90 text-ink hover:scale-110`}
          >
            {fs.active ? <Minimize className="h-5 w-5" aria-hidden="true" /> : <Maximize className="h-5 w-5" aria-hidden="true" />}
          </button>
        )}
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t.gallery.close} className={`${roundBtn} bg-white text-ink hover:rotate-90`}>
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      {n > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label={t.gallery.prev}
            className={`${roundBtn} absolute bottom-4 left-4 bg-sun text-ink hover:scale-110 sm:bottom-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2`}
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label={t.gallery.next}
            className={`${roundBtn} absolute bottom-4 right-4 bg-sun text-ink hover:scale-110 sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2`}
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </>
      )}
      <p
        className="absolute bottom-4 left-1/2 flex max-w-[calc(100%-136px)] -translate-x-1/2 flex-col items-center rounded-[20px] bg-white/90 px-3.5 py-1.5 text-center text-ink sm:bottom-5 sm:max-w-[min(640px,calc(100%-160px))]"
        aria-live="polite"
        onClick={(e) => e.stopPropagation()}
      >
        {photo.alt && <span className="line-clamp-2 text-[0.82rem] font-bold leading-snug sm:text-sm">{alt}</span>}
        {n > 1 && (
          <span className="text-[0.8rem] font-extrabold text-ink-soft">
            {index + 1} / {n}
          </span>
        )}
      </p>
    </motion.div>
  );
}

/** Полноэкранный просмотр поверх страницы (через портал) + скрытие кнопки WhatsApp, пока он открыт. */
export function LightboxPortal({ photos, open, setOpen }: { photos: GalleryItem[]; open: number | null; setOpen: (i: number | null) => void }) {
  const { setLightboxOpen } = useUi();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => setLightboxOpen(open !== null), [open, setLightboxOpen]);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>{open !== null && photos[open] && <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}</AnimatePresence>,
    document.body,
  );
}
