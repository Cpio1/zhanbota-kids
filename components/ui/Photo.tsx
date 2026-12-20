import type { ImageAsset } from "@/lib/media";

/**
 * Фотография с облегчёнными WebP-вариантами (srcset) и оригиналом в качестве запасного варианта.
 * `sizes` подсказывает браузеру ширину на экране — он сам выберет файл нужного размера.
 * Пропорции не искажаются: изображение заполняет рамку через object-cover (обрезка, без растяжения).
 */
export function Photo({
  photo,
  alt,
  sizes,
  className = "",
  priority = false,
}: {
  photo: ImageAsset;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <>
      <picture className="contents">
        {photo.webpSrcSet && <source type="image/webp" srcSet={photo.webpSrcSet} sizes={sizes} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={className}
        />
      </picture>
      {/* Версия для слабовидящих с выключенными изображениями: вместо фото — его описание (обычно скрыто). */}
      <span className="a11y-alt">{alt}</span>
    </>
  );
}
