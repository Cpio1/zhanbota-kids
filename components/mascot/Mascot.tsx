"use client";

import { createContext, useContext } from "react";
import { preload } from "react-dom";
import { CamelSvg, type Pose } from "./CamelSvg";

/** Имя PNG-файла в public/images/mascots для каждого раздела. */
export type MascotSlot = "hero" | "about" | "groups" | "nutrition" | "gallery" | "parents" | "documents" | "contacts";

const POSE_BY_SLOT: Record<MascotSlot, Pose> = {
  hero: "greet",
  about: "wave",
  groups: "blocks",
  nutrition: "fruits",
  gallery: "camera",
  parents: "heart",
  documents: "book",
  contacts: "phone",
};

const MascotFiles = createContext<Partial<Record<MascotSlot, string>>>({});

export function MascotProvider({ files, children }: { files: Partial<Record<MascotSlot, string>>; children: React.ReactNode }) {
  return <MascotFiles.Provider value={files}>{children}</MascotFiles.Provider>;
}

/**
 * Верблюжонок «Жанбота». Если в public/images/mascots есть <slot>.png — показывается PNG,
 * иначе аккуратный SVG того же персонажа.
 * Маскот всегда виден с первого кадра во всех разделах: без opacity: 0, задержек, whileInView
 * и IntersectionObserver — иначе в статическом HTML он скрыт до гидратации/прокрутки.
 * Живые движения (покачивание, дыхание, моргание, лапки) — CSS-анимации без изменения прозрачности.
 */
export function Mascot({ slot, alt, className = "" }: { slot: MascotSlot; alt: string; className?: string }) {
  const files = useContext(MascotFiles);
  const src = files[slot];
  const isHero = slot === "hero";
  // Предзагрузка PNG всех разделов: картинка готова до того, как раздел появится на экране.
  if (src) preload(src, { as: "image", fetchPriority: isHero ? "high" : "low" });

  return (
    <div data-mascot="" className={`pointer-events-none select-none ${className}`} style={{ transformOrigin: "50% 100%" }}>
      <div className="animate-bob">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            loading="eager"
            fetchPriority={isHero ? "high" : "auto"}
            decoding={isHero ? "sync" : "async"}
            className="h-auto w-full object-contain"
          />
        ) : (
          <CamelSvg pose={POSE_BY_SLOT[slot]} title={alt} className="h-auto w-full overflow-visible" />
        )}
      </div>
    </div>
  );
}
