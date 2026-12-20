"use client";

import { Check, Eye, Image as ImageIcon, ImageOff, RotateCcw, Type, X } from "lucide-react";
import { useA11y } from "@/lib/a11y";
import { useI18n } from "@/lib/i18n";
import { A11Y_FONTS, A11Y_SCHEMES, A11Y_SPACINGS, type A11yScheme } from "@/lib/a11y-config";

export const A11Y_PANEL_ID = "a11y-panel";

/** Образцы цветовых схем — кнопки сохраняют свои цвета и в режиме для слабовидящих. */
const SCHEME_SWATCH: Record<A11yScheme, { bg: string; fg: string }> = {
  bw: { bg: "#ffffff", fg: "#000000" },
  wb: { bg: "#000000", fg: "#ffffff" },
  blue: { bg: "#9dd1ff", fg: "#063462" },
  yellow: { bg: "#fff200", fg: "#000000" },
};

const FONT_LABEL = { "100": "A", "150": "A+", "200": "A++" } as const;

/** Кнопка «Версия для слабовидящих» в шапке (иконка глаза; на широких экранах — с подписью). */
export function AccessibilityToggle({ withLabel = false }: { withLabel?: boolean }) {
  const { t } = useI18n();
  const { settings, toggle } = useA11y();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={settings.on}
      aria-controls={A11Y_PANEL_ID}
      aria-expanded={settings.on ? settings.open : undefined}
      aria-label={t.a11y.button}
      title={t.a11y.button}
      data-a11y-ui=""
      className={`a11y-toggle flex h-10 shrink-0 items-center justify-center gap-2 rounded-[48%_52%_44%_56%/56%_44%_56%_44%] bg-white/90 text-ink shadow-[inset_0_0_0_2px_#fde7b8] transition-transform hover:scale-105 active:scale-95 ${
        withLabel ? "px-3.5 text-[14px] font-extrabold" : "w-10"
      }`}
    >
      <Eye className="h-5 w-5 shrink-0" aria-hidden="true" />
      {withLabel && <span className="whitespace-nowrap">{t.a11y.buttonShort}</span>}
    </button>
  );
}

/** Кнопка в мобильном меню: включает версию для слабовидящих (или открывает её панель). */
export function AccessibilityMenuButton({ onDone }: { onDone: () => void }) {
  const { t } = useI18n();
  const { settings, toggle, update } = useA11y();
  return (
    <button
      type="button"
      onClick={() => {
        if (settings.on) update({ open: true });
        else toggle();
        onDone();
      }}
      aria-pressed={settings.on}
      className="btn-zh bg-white text-ink shadow-[inset_0_0_0_2.5px_#fde7b8] sm:col-span-2"
    >
      <Eye className="h-5 w-5" aria-hidden="true" />
      {t.a11y.button}
    </button>
  );
}

const btn =
  "a11y-btn inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-[12px] border-2 border-current px-3 text-[15px] font-extrabold leading-none";

/**
 * Панель настроек: размер шрифта, цветовая схема, изображения, интервал, возврат к обычной версии.
 * Всегда есть в разметке (видимость — по атрибуту data-a11y-panel на <html>), поэтому при загрузке
 * в режиме для слабовидящих шапка не «прыгает». Размеры заданы в px — панель не растёт вместе со шрифтом сайта.
 */
export function AccessibilityPanel() {
  const { t } = useI18n();
  const { settings, update, reset } = useA11y();
  const a = t.a11y;

  return (
    <div id={A11Y_PANEL_ID} role="region" aria-label={a.panel} data-a11y-ui="" className="a11y-panel border-b-2 border-current">
      <div className="mx-auto flex max-w-[1360px] items-center gap-x-3 gap-y-2 overflow-x-auto overscroll-x-contain px-3 py-2 sm:px-5 lg:flex-wrap lg:overflow-visible [&>*]:shrink-0">
        <p className="flex min-h-11 items-center gap-2 text-[15px] font-black">
          <Eye className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only 2xl:not-sr-only">{a.button}</span>
        </p>

        <div role="group" aria-label={a.font} className="flex items-center gap-1.5">
          <Type className="h-5 w-5" aria-hidden="true" />
          {A11Y_FONTS.map((f) => (
            <button key={f} type="button" aria-pressed={settings.font === f} onClick={() => update({ font: f })} className={btn} aria-label={`${a.font}: ${f}%`}>
              {FONT_LABEL[f]} <span className="hidden text-[13px] 2xl:inline">({f}%)</span>
            </button>
          ))}
        </div>

        <div role="group" aria-label={a.scheme} className="flex items-center gap-1.5">
          {A11Y_SCHEMES.map((sc) => {
            const on = settings.scheme === sc;
            return (
              <button
                key={sc}
                type="button"
                aria-pressed={on}
                aria-label={`${a.scheme}: ${a.schemes[sc]}`}
                title={a.schemes[sc]}
                onClick={() => update({ scheme: sc })}
                data-a11y-keep=""
                className={`${btn} ${on ? "outline outline-[3px] outline-offset-2" : ""}`}
                style={{ background: SCHEME_SWATCH[sc].bg, color: SCHEME_SWATCH[sc].fg, borderColor: SCHEME_SWATCH[sc].fg, outlineColor: on ? "currentColor" : undefined }}
              >
                {on && <Check className="h-4 w-4" aria-hidden="true" />}
                {a.schemesShort[sc]}
              </button>
            );
          })}
        </div>

        <button type="button" data-active={!settings.images || undefined} onClick={() => update({ images: !settings.images })} className={btn}>
          {settings.images ? <ImageIcon className="h-5 w-5" aria-hidden="true" /> : <ImageOff className="h-5 w-5" aria-hidden="true" />}
          {settings.images ? a.imagesOn : a.imagesOff}
        </button>

        <div role="group" aria-label={a.spacing} className="flex items-center gap-1.5">
          {A11Y_SPACINGS.map((sp) => (
            <button key={sp} type="button" aria-pressed={settings.spacing === sp} onClick={() => update({ spacing: sp })} className={btn} aria-label={`${a.spacing}: ${a.spacings[sp]}`}>
              {a.spacings[sp]}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <button type="button" onClick={reset} className={btn}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {a.reset}
          </button>
          <button type="button" onClick={() => update({ open: false })} aria-label={a.collapse} title={a.collapse} className={`${btn} w-11 px-0`}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
