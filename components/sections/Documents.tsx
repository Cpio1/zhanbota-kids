"use client";

import { ExternalLink, FolderOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { DOCUMENTS_FOLDER_URL } from "@/config/documents";
import { Mascot } from "@/components/mascot/Mascot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ShapeBg } from "@/components/decor/shapes";
import { BookIcon, Cloud, Ornament, Paper, Pencil, Sparkle, Star, WavyLine } from "@/components/decor/Decor";

export function Documents() {
  const { t, lang } = useI18n();

  return (
    <section id="documents" aria-labelledby="documents-title" className="section-zh overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="clip-blob-a absolute -left-24 bottom-[-60px] h-72 w-72 bg-leaf-soft opacity-60" />
        <div className="clip-blob-c absolute -right-20 top-6 h-56 w-56 bg-sun-soft opacity-50" />
        <Cloud className="absolute right-[6%] top-[3%] w-20 lg:right-[34%] lg:top-[5%] animate-drift" color="#d9efd6" shade="#c4e4c0" />
        <Star className="absolute bottom-[10%] right-[8%] w-5 animate-twinkle" color="#67c8c7" />
        <Sparkle className="absolute left-[62%] top-[3%] w-4 lg:left-[30%] lg:top-[12%] animate-twinkle [animation-delay:1s]" color="#f5b041" />
      </div>

      <div className="container-zh grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 xl:gap-14">
        <div>
          <SectionTitle kicker={t.documents.kicker} title={t.documents.title} color="#3f8a3a" wave="#8ccb87" id="documents-title" />
          <Reveal delay={0.05}>
            <p className="lead-zh mt-3">{t.documents.lead}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[22px_30px_24px_28px] bg-cream px-4 py-2.5 text-[0.9rem] font-extrabold text-ink lg:mt-6">
              <Ornament className="w-6" color="#e99560" width={4} />
              {SITE.legalName[lang]}
              <span className="text-ink-soft">·</span>
              <span>
                {t.documents.binLabel} {SITE.bin}
              </span>
            </p>
          </Reveal>
          <p className="mt-4 text-[0.88rem] font-bold text-ink-soft">{t.documents.note}</p>
        </div>

        {/* Папка: задняя стенка с язычком → листы → передняя стенка с заголовком и кнопкой.
            Без Reveal: внутри верблюжонок, который должен быть виден с первого кадра. */}
        <div className="relative isolate mx-auto w-full max-w-[460px] sm:max-w-[640px] lg:max-w-[720px]">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <ShapeBg shape="folderBack" fill="#F5B041" />
            <Paper className="absolute right-[34%] top-3 w-[88px] -rotate-6 sm:top-2 sm:w-[120px]" color="#67c8c7" />
            <Paper className="absolute right-[13%] top-5 w-[84px] rotate-[8deg] sm:top-4 sm:w-[116px]" color="#e99560" />
          </div>

          <div className="relative mt-[72px] flex flex-col px-8 pb-6 pt-12 sm:mt-[92px] sm:min-h-[300px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:px-12 sm:py-12 lg:min-h-[clamp(290px,46vh,400px)] lg:px-10 xl:px-14">
            <ShapeBg shape="folderFront" fill="#FDE7B8" />
            <div className="sm:min-w-[min(100%,13rem)] sm:flex-1">
              <h3 className="h-section text-ink text-balance">{t.documents.folderTitle}</h3>
              <WavyLine className="mt-3 h-3 w-24" color="#e99560" />
              <a
                href={DOCUMENTS_FOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-zh group mt-6 w-full bg-leaf text-ink shadow-[0_10px_22px_-12px_rgba(63,138,58,0.9)] sm:w-auto sm:px-9"
              >
                <FolderOpen className="h-5 w-5" aria-hidden="true" />
                {t.documents.view}
                <ExternalLink className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only">({t.documents.newTab})</span>
              </a>
            </div>

            <div className="relative mt-5 flex shrink-0 justify-center sm:-mb-16 sm:mt-0 sm:self-end [html[data-a11y]_&]:mb-0">
              <Mascot slot="documents" alt={t.documents.mascotAlt} className="w-[150px] sm:w-[190px] lg:w-[clamp(150px,min(15vw,32vh),250px)]" />
              <BookIcon className="absolute bottom-3 left-3 w-10 sm:w-12 -rotate-6 sm:-left-14 sm:bottom-6 lg:max-xl:hidden" color="#8ccb87" />
              <Pencil className="absolute right-3 top-6 w-10 sm:w-12 rotate-[30deg] animate-sway sm:-right-4 sm:top-1" color="#67c8c7" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
