"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Backpack,
  Ban,
  CalendarHeart,
  Candy,
  Check,
  ChevronDown,
  Clock,
  CloudSun,
  Coins,
  DoorOpen,
  Gem,
  HeartHandshake,
  HeartPulse,
  Info,
  MessagesSquare,
  Moon,
  Pill,
  Scissors,
  Shirt,
  Smartphone,
  Sprout,
  Sun as SunIcon,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { AdaptationId, ParentsTabId } from "@/locales/parents";
import { Mascot } from "@/components/mascot/Mascot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ShapeBg, type ShapeName } from "@/components/decor/shapes";
import { Cloud, Flower, Ornament, Sparkle, Star } from "@/components/decor/Decor";

/** Быстрые мягкие переходы (≈200 мс); при «Уменьшить движение» MotionConfig оставляет только смену прозрачности. */
const EASE = [0.22, 1, 0.36, 1] as const;
const FAST = { duration: 0.22, ease: EASE };

const TABS: { id: ParentsTabId; icon: LucideIcon; color: string; soft: string; accent: string; radius: string }[] = [
  { id: "adaptation", icon: HeartHandshake, color: "#F5B041", soft: "#FDE7B8", accent: "#B8770F", radius: "rounded-[30px_44px_34px_48px/36px_46px_32px_42px]" },
  { id: "home", icon: Backpack, color: "#E99560", soft: "#FBDCC6", accent: "#B85A22", radius: "rounded-[44px_30px_48px_34px/42px_34px_46px_30px]" },
  { id: "rules", icon: CalendarHeart, color: "#67C8C7", soft: "#CDEEEE", accent: "#23807F", radius: "rounded-[34px_48px_30px_44px/30px_44px_38px_46px]" },
];

const VARIANTS: { id: AdaptationId; icon: LucideIcon; shape: ShapeName; fill: string; stroke: string; accent: string }[] = [
  { id: "fast", icon: SunIcon, shape: "cloud", fill: "#FDE7B8", stroke: "#F5B041", accent: "#B8770F" },
  { id: "gradual", icon: CloudSun, shape: "blobB", fill: "#CDEEEE", stroke: "#67C8C7", accent: "#23807F" },
  { id: "long", icon: Sprout, shape: "blobC", fill: "#D9EFD6", stroke: "#8CCB87", accent: "#3F8A3A" },
];

const HOME_ICONS: { icon: LucideIcon; bg: string; clip: string }[] = [
  { icon: Gem, bg: "#FDE7B8", clip: "clip-blob-a" },
  { icon: Coins, bg: "#D8F0FC", clip: "clip-blob-c" },
  { icon: Scissors, bg: "#FBDCC6", clip: "clip-blob-b" },
  { icon: Pill, bg: "#D9EFD6", clip: "clip-drop" },
  { icon: Smartphone, bg: "#CDEEEE", clip: "clip-blob-a" },
  { icon: Candy, bg: "#FFE9C9", clip: "clip-blob-c" },
];

const RULE_ICONS: { icon: LucideIcon; color: string }[] = [
  { icon: Clock, color: "#F5B041" },
  { icon: Moon, color: "#91D5F5" },
  { icon: Shirt, color: "#E99560" },
  { icon: HeartPulse, color: "#8CCB87" },
  { icon: MessagesSquare, color: "#67C8C7" },
  { icon: DoorOpen, color: "#F5B041" },
];

/* ---------------------------- Адаптация ---------------------------- */

function AdaptationPanel() {
  const { t } = useI18n();
  const a = t.parents.adaptation;
  const [variant, setVariant] = useState<AdaptationId>("fast");
  const [openTip, setOpenTip] = useState<number | null>(0);
  const uid = useId();
  const v = VARIANTS.find((x) => x.id === variant)!;
  const info = a.variants[variant];
  const VIcon = v.icon;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-[clamp(20px,2.6vw,40px)]">
      {/* Варианты адаптации */}
      <div>
        <p className="text-[1.02rem] font-black text-ink">{a.pickTitle}</p>
        <p className="mt-0.5 text-[0.86rem] font-bold text-ink-soft lg:sr-only">{a.pickHint}</p>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3 lg:mt-2.5" role="group" aria-label={a.pickTitle}>
          {VARIANTS.map((x) => {
            const on = x.id === variant;
            const Icon = x.icon;
            return (
              <button
                key={x.id}
                type="button"
                aria-pressed={on}
                aria-controls={`${uid}-variant`}
                onClick={() => setVariant(x.id)}
                className={`group relative isolate flex min-h-[96px] flex-col items-center justify-center px-2 pb-3 pt-4 text-center transition-transform duration-200 hover:-translate-y-0.5 xl:min-h-[clamp(64px,9.5vh,96px)] xl:flex-row xl:justify-start xl:gap-2.5 xl:px-4 xl:py-2.5 xl:text-left ${
                  on ? "-translate-y-1" : ""
                }`}
              >
                <ShapeBg shape={x.shape} fill={on ? x.fill : "#ffffff"} stroke={x.stroke} strokeDash={!on} shadow={on} />
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200"
                  style={{ background: on ? x.stroke : x.fill }}
                  aria-hidden="true"
                >
                  <Icon className="h-[18px] w-[18px] text-ink" />
                </span>
                <span className="mt-1.5 xl:mt-0">
                  <span className="block text-[0.86rem] font-black leading-tight text-ink sm:text-[0.92rem]">{a.variants[x.id].title}</span>
                  <span className="mt-0.5 block text-[0.72rem] font-extrabold leading-tight sm:text-[0.76rem]" style={{ color: x.accent }}>
                    {a.variants[x.id].time}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Описание выбранного варианта */}
        <div id={`${uid}-variant`} aria-live="polite" className="relative isolate mt-4 px-5 pb-5 pt-6 sm:px-7 lg:mt-[clamp(8px,1.6vh,16px)] lg:pb-[clamp(12px,2.2vh,20px)] lg:pt-[clamp(14px,2.6vh,24px)]">
          <ShapeBg shape="wavyCard" fill={v.fill} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={variant} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={FAST}>
              <p className="flex items-center gap-2 text-[1.05rem] font-black text-ink">
                <VIcon className="h-5 w-5 shrink-0" style={{ color: v.accent }} aria-hidden="true" />
                {info.title}
              </p>
              <p className="mt-1 text-[0.92rem] font-bold leading-snug text-ink-soft">{info.text}</p>
              <p className="mt-2 text-[0.8rem] font-black uppercase tracking-[0.06em]" style={{ color: v.accent }}>
                {a.tipsTitle}
              </p>
              <ul className="mt-1 grid gap-1">
                {info.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-[0.9rem] font-bold leading-snug text-ink">
                    <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-white" aria-hidden="true">
                      <Check className="h-3 w-3" style={{ color: v.accent }} strokeWidth={3} />
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <p className="mt-2.5 flex items-start gap-2 border-t-2 border-dashed border-ink/10 pt-2 text-[0.82rem] font-bold leading-snug text-ink-soft">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-peach-deep" aria-hidden="true" />
            {a.note}
          </p>
        </div>
      </div>

      {/* Советы — раскрывающийся список */}
      <div>
        <p className="flex items-center gap-2 text-[1.02rem] font-black text-ink">
          <Ornament className="w-6" color="#e99560" width={4} />
          {a.guideTitle}
        </p>
        <ul className="mt-3 grid gap-2 lg:gap-1.5">
          {a.guide.map((g, i) => {
            const open = openTip === i;
            const panelId = `${uid}-tip-${i}`;
            return (
              <li
                key={g.title}
                className={`overflow-hidden transition-colors duration-200 ${
                  ["rounded-[20px_30px_24px_28px]", "rounded-[30px_20px_28px_24px]", "rounded-[24px_28px_20px_30px]"][i % 3]
                } ${open ? "bg-white shadow-[0_10px_22px_-16px_rgba(52,69,74,0.6)]" : "bg-white/70"}`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenTip(open ? null : i)}
                    className="flex min-h-[44px] w-full items-center gap-3 px-3.5 py-2 text-left text-[0.93rem] font-extrabold text-ink lg:min-h-[clamp(36px,5.4vh,44px)] lg:py-1.5"
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.8rem] font-black"
                      style={{ background: open ? "#F5B041" : "#FDE7B8" }}
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1">{g.title}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-ink-soft transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={FAST}
                    >
                      <ul className="grid gap-1 pb-3 pl-[52px] pr-4">
                        {g.points.map((p) => (
                          <li key={p} className="relative text-[0.88rem] font-bold leading-snug text-ink-soft before:absolute before:-left-3.5 before:top-[0.5em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-peach">
                            {p}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------------- Что оставить дома ---------------------------- */

function HomePanel() {
  const { t } = useI18n();
  const h = t.parents.home;
  return (
    <div className="a11y-card relative isolate px-5 pb-7 pt-6 sm:px-10 sm:pb-9 sm:pt-10 lg:px-[clamp(46px,4.6vw,76px)] lg:pb-[clamp(28px,4.6vh,42px)] lg:pt-[clamp(30px,5vh,46px)]">
      {/* «Рюкзачок»: волнистая карточка с пунктирным контуром */}
      <ShapeBg shape="wavyCard" fill="#ffffff" stroke="#E99560" strokeDash className="hidden sm:block" />
      {/* На узких экранах карточка высокая — волна растянулась бы, поэтому мягкая асимметричная рамка */}
      <div className="absolute inset-0 -z-10 rounded-[34px_52px_38px_56px/40px_46px_36px_52px] border-[2.5px] border-dashed border-peach bg-white sm:hidden" aria-hidden="true" />
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
        <span className="clip-flower flex h-14 w-14 shrink-0 items-center justify-center bg-peach" aria-hidden="true">
          <Backpack className="h-6 w-6 text-ink" />
        </span>
        <div>
          <p className="text-[1.1rem] font-black leading-tight text-ink lg:text-[1.2rem]">{h.title}</p>
          <p className="mt-0.5 text-[0.9rem] font-bold text-ink-soft">{h.lead}</p>
        </div>
      </div>
      <ul className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:mt-[clamp(14px,3vh,26px)] lg:grid-cols-3 lg:gap-y-[clamp(14px,2.8vh,26px)]">
        {h.items.map((item, i) => {
          const s = HOME_ICONS[i];
          const Icon = s.icon;
          return (
            <motion.li
              key={item.title}
              className="flex items-start gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...FAST, delay: 0.03 * i }}
            >
              <span className="relative shrink-0" aria-hidden="true">
                <span className={`${s.clip} flex h-[52px] w-[52px] items-center justify-center`} style={{ background: s.bg }}>
                  <Icon className="h-6 w-6 text-ink" />
                </span>
                <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(52,69,74,0.25)]">
                  <Ban className="h-4 w-4 text-peach-deep" strokeWidth={2.6} />
                </span>
              </span>
              <span>
                <span className="block text-[0.95rem] font-black leading-snug text-ink">{item.title}</span>
                <span className="mt-0.5 block text-[0.86rem] font-bold leading-snug text-ink-soft">{item.text}</span>
              </span>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-5 flex items-start gap-2 pl-2 text-[0.84rem] font-bold leading-snug text-ink-soft sm:pl-4 lg:mt-[clamp(12px,2.6vh,22px)]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-peach-deep" aria-hidden="true" />
        {h.note}
      </p>
    </div>
  );
}

/* ---------------------------- 6 ежедневных правил ---------------------------- */

function RulesPanel() {
  const { t } = useI18n();
  const r = t.parents.rules;
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <p className="text-[1.1rem] font-black text-ink lg:text-[1.2rem]">{r.title}</p>
        <p className="text-[0.9rem] font-bold text-ink-soft">{r.lead}</p>
      </div>

      <div className="relative mt-5 lg:mt-[clamp(16px,3.4vh,30px)]">
        {/* «Тропинка дня»: солнце → луна, волнистая пунктирная линия (только десктоп) */}
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-[4%] top-[14px] hidden h-[44px] w-[92%] lg:block" aria-hidden="true">
          <path d="M0 30 C100 0 200 0 300 30 C400 60 500 60 600 30 C700 0 800 0 900 30 C1000 60 1100 60 1200 30" fill="none" stroke="#67C8C7" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <SunIcon className="absolute -left-1 -top-7 hidden h-7 w-7 text-sun lg:block" aria-hidden="true" />
        <Moon className="absolute -right-1 -top-7 hidden h-6 w-6 text-sky lg:block" aria-hidden="true" />
        {/* мобильная/планшетная линия слева */}
        <span className="absolute bottom-6 left-[27px] top-6 border-l-[3px] border-dotted border-teal/70 lg:hidden" aria-hidden="true" />

        <ol className="relative grid gap-4 lg:grid-cols-6 lg:gap-[clamp(10px,1.4vw,22px)]">
          {r.items.map((item, i) => {
            const s = RULE_ICONS[i];
            const Icon = s.icon;
            return (
              <motion.li
                key={item.title}
                className="flex items-start gap-3 lg:flex-col lg:items-center lg:text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...FAST, delay: 0.035 * i }}
              >
                <span className={`relative shrink-0 ${i % 2 ? "lg:translate-y-3" : ""}`}>
                  <span className="clip-flower flex h-[56px] w-[56px] items-center justify-center lg:h-[clamp(58px,9vh,72px)] lg:w-[clamp(58px,9vh,72px)]" style={{ background: s.color }}>
                    <Icon className="h-6 w-6 text-ink lg:h-7 lg:w-7" aria-hidden="true" />
                  </span>
                  <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[0.78rem] font-black text-ink shadow-[0_2px_6px_rgba(52,69,74,0.25)]">
                    {i + 1}
                  </span>
                </span>
                <span className="min-w-0 lg:mt-[clamp(10px,2.4vh,22px)]">
                  <span className="block text-[0.95rem] font-black leading-snug text-ink">{item.title}</span>
                  <span className="mt-1 block text-[0.86rem] font-bold leading-snug text-ink-soft">{item.text}</span>
                </span>
              </motion.li>
            );
          })}
        </ol>
      </div>

      <p className="mt-5 flex items-start gap-2 text-[0.84rem] font-bold leading-snug text-ink-soft lg:mt-[clamp(14px,3vh,28px)]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
        {r.note}
      </p>
    </div>
  );
}

/* ---------------------------- Раздел ---------------------------- */

export function Parents() {
  const { t } = useI18n();
  const p = t.parents;
  const [tab, setTab] = useState<ParentsTabId>("adaptation");
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  // Клавиатура по шаблону WAI-ARIA Tabs: ← → Home End, вкладка активируется сразу.
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = TABS.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setTab(TABS[next].id);
    refs.current[next]?.focus();
  };

  return (
    <section id="parents" aria-labelledby="parents-title" className="section-zh overflow-hidden bg-[linear-gradient(175deg,#fffaf0_0%,#fff4dc_60%,#fdeee4_100%)]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="clip-blob-c absolute -right-24 -top-20 h-72 w-72 bg-sun-soft opacity-60" />
        <div className="clip-cloud absolute -left-20 bottom-[-40px] h-48 w-72 bg-teal-soft opacity-60" />
        <Cloud className="absolute left-[44%] top-[4%] w-20 animate-drift" color="#fbdcc6" shade="#f6c6a4" />
        <Star className="absolute right-[3%] top-[46%] w-5 animate-twinkle" color="#67c8c7" />
        <Sparkle className="absolute left-[2%] top-[38%] w-4 animate-twinkle [animation-delay:1.3s]" color="#e99560" />
        <Flower className="absolute bottom-[5%] right-[3%] hidden w-8 animate-sway lg:block" petal="#91d5f5" />
      </div>

      <div className="container-zh">
        {/* Заголовок: название + пояснение + верблюжонок */}
        <div className="flex items-end justify-between gap-4">
          <div className="lg:flex lg:items-end lg:gap-10">
            <SectionTitle kicker={p.kicker} title={p.title} color="#b85a22" wave="#e99560" id="parents-title" />
            <Reveal delay={0.05}>
              <p className="lead-zh mt-2 max-w-[34rem] lg:mt-0 lg:pb-3">{p.lead}</p>
            </Reveal>
          </div>
          <Mascot slot="parents" alt={p.mascotAlt} className="w-[92px] shrink-0 sm:w-[110px] lg:w-[clamp(92px,15vh,138px)]" />
        </div>

        {/* Вкладки */}
        <div role="tablist" aria-label={p.tabsLabel} className="mt-4 grid grid-cols-3 gap-2 sm:gap-3 lg:mt-[clamp(12px,2.6vh,24px)] lg:flex lg:gap-4">
          {TABS.map((x, i) => {
            const on = x.id === tab;
            const Icon = x.icon;
            return (
              <button
                key={x.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                id={`${uid}-tab-${x.id}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-label={p.tabs[x.id].title}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => setTab(x.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`relative isolate flex min-h-[76px] flex-col items-center justify-center gap-1 px-2 py-2.5 text-center transition-transform duration-200 hover:-translate-y-0.5 lg:min-h-[58px] lg:flex-1 lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:text-left ${x.radius} ${
                  on ? "" : "bg-white/75 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.9)]"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId={`${uid}-tab-active`}
                    className={`absolute inset-0 -z-10 ${x.radius}`}
                    style={{ background: x.soft, boxShadow: `inset 0 0 0 2.5px ${x.color}, 0 12px 22px -16px ${x.color}` }}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span
                  className="clip-flower flex h-10 w-10 shrink-0 items-center justify-center transition-colors duration-200"
                  style={{ background: on ? x.color : x.soft }}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5 text-ink" />
                </span>
                <span className="text-[0.84rem] font-black leading-tight text-ink sm:text-[0.9rem] lg:text-[1rem]">
                  <span className="lg:hidden">{p.tabs[x.id].short}</span>
                  <span className="hidden lg:inline">{p.tabs[x.id].title}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Содержимое активной вкладки */}
        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${tab}`}
          tabIndex={0}
          className="mt-5 rounded-[28px] focus-visible:outline-offset-4 lg:mt-[clamp(14px,2.8vh,26px)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={FAST}>
              {tab === "adaptation" && <AdaptationPanel />}
              {tab === "home" && <HomePanel />}
              {tab === "rules" && <RulesPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
