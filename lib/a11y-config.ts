/**
 * Версия для слабовидящих: настройки, ключ хранения и скрипт для <head>.
 * Режим включается только вручную (кнопка с глазом в шапке) и сохраняется в localStorage.
 * Системные настройки (тёмная тема, контраст) не учитываются — сайт всегда светлый, пока пользователь сам не выберет схему.
 */
export type A11yFont = "100" | "150" | "200";
export type A11yScheme = "bw" | "wb" | "blue" | "yellow";
export type A11ySpacing = "normal" | "md" | "lg";

export interface A11ySettings {
  /** Режим для слабовидящих включён. */
  on: boolean;
  /** Панель настроек развёрнута (× только сворачивает её, режим остаётся). */
  open: boolean;
  font: A11yFont;
  scheme: A11yScheme;
  images: boolean;
  spacing: A11ySpacing;
}

export const A11Y_STORAGE_KEY = "zhanbota-a11y";

export const A11Y_DEFAULTS: A11ySettings = { on: false, open: true, font: "100", scheme: "bw", images: true, spacing: "normal" };

export const A11Y_FONTS: A11yFont[] = ["100", "150", "200"];
export const A11Y_SCHEMES: A11yScheme[] = ["bw", "wb", "blue", "yellow"];
export const A11Y_SPACINGS: A11ySpacing[] = ["normal", "md", "lg"];

/** Атрибуты на <html>, по которым работают стили из globals.css. */
export function a11yAttributes(s: A11ySettings): Record<string, string | null> {
  return {
    "data-a11y": s.on ? "on" : null,
    "data-a11y-font": s.on ? s.font : null,
    "data-a11y-scheme": s.on ? s.scheme : null,
    "data-a11y-images": s.on && !s.images ? "off" : null,
    "data-a11y-spacing": s.on ? s.spacing : null,
    "data-a11y-panel": s.on && s.open ? "open" : null,
  };
}

/**
 * Выполняется до отрисовки страницы: применяет сохранённые настройки, чтобы не было «мигания»
 * обычного дизайна при загрузке в режиме для слабовидящих.
 */
export const A11Y_HEAD_SCRIPT = `try{var a=JSON.parse(localStorage.getItem(${JSON.stringify(A11Y_STORAGE_KEY)})||"null");if(a&&a.on===true){var h=document.documentElement,ok=function(v,l){return l.indexOf(v)>=0};h.setAttribute("data-a11y","on");h.setAttribute("data-a11y-font",ok(a.font,${JSON.stringify(A11Y_FONTS)})?a.font:"100");h.setAttribute("data-a11y-scheme",ok(a.scheme,${JSON.stringify(A11Y_SCHEMES)})?a.scheme:"bw");h.setAttribute("data-a11y-spacing",ok(a.spacing,${JSON.stringify(A11Y_SPACINGS)})?a.spacing:"normal");if(a.images===false)h.setAttribute("data-a11y-images","off");if(a.open!==false)h.setAttribute("data-a11y-panel","open")}}catch(e){}`;
