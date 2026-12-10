import React from "react";
import { ArrowRight, ExternalLink, Maximize2, ShieldCheck } from "lucide-react";
import { ASSET_PATHS, COMPANY_INFO } from "../data/content";
import { VisualAssetItem } from "../types";
import { useLanguage } from "../i18n/LanguageContext";
import { MirageLogo } from "./MirageLogo";

interface HeroSectionProps {
  onScrollToContact: () => void;
  onOpenLightbox: (items: VisualAssetItem[], startIndex: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToContact,
  onOpenLightbox,
}) => {
  const { t } = useLanguage();

  const heroMedia: VisualAssetItem[] = [
    {
      id: "hero-flyer-1",
      src: ASSET_PATHS.flyer1,
      title: `${t.productName} — ${t.heroCard1Label}`,
      caption: t.heroSubtitle,
      category: "flyer",
      stepLabel: `01 · ${t.heroCard1Label}`,
    },
    {
      id: "hero-flyer-2",
      src: ASSET_PATHS.flyer2,
      title: `MIRAGE AI — ${t.heroCard2Label}`,
      caption: t.indTitle,
      category: "flyer",
      stepLabel: `02 · ${t.heroCard2Label}`,
    },
  ];

  return (
    <section className="bg-[#0B1221] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
        {/* Main 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            {/* Unboxed kicker + brand credibility line */}
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-sky-300 font-semibold">
              <MirageLogo size="xs" className="border-slate-700" />
              <span>{t.heroKicker}</span>
            </div>

            <h1 className="text-[clamp(2.15rem,4.1vw,3.6rem)] font-extrabold tracking-tight leading-[1.18] text-white">
              <span className="block text-slate-200 font-bold text-[clamp(1.35rem,2.4vw,2rem)] mb-2">
                {t.heroTitleLine1}
              </span>
              <span className="text-white">{t.heroTitleLine2}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {t.heroSubtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onScrollToContact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm sm:text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>{t.heroCtaTrial}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" />
              </button>

              <a
                href={COMPANY_INFO.flyerDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold border border-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.heroCtaFlyerDemo}</span>
                <ExternalLink className="w-4 h-4 text-sky-400" />
              </a>

              <a
                href={COMPANY_INFO.adminDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-transparent hover:bg-slate-800/70 text-slate-200 text-sm font-semibold border border-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.heroCtaAdminDemo}</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Official Patent & Copyright trust bar (clean unboxed metadata) */}
            <div className="pt-5 border-t border-slate-800/90 space-y-1.5 text-xs sm:text-sm text-slate-300">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{t.heroTrustPatent}</span>
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-sky-300 font-semibold">{t.heroTrustCopyright}</span>
              </div>
              <div className="text-xs text-slate-400">
                {t.heroTrustPrinciple} · {t.phoneLabel} {COMPANY_INFO.phone}
              </div>
            </div>
          </div>

          {/* Right column: Dual Flyer Showcase Visuals */}
          <div className="lg:col-span-5 flex items-center">
            <div className="w-full grid grid-cols-2 gap-4 items-stretch">
              {heroMedia.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(heroMedia, idx)}
                  className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/80 hover:border-blue-500 transition-all text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <div className="aspect-[9/16] w-full overflow-hidden bg-slate-950">
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent p-3.5 pt-10 flex items-end justify-between gap-2">
                    <span className="text-xs font-semibold text-white leading-snug">
                      {idx === 0 ? t.heroCard1Label : t.heroCard2Label}
                    </span>
                    <Maximize2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <div className="mt-12 pt-8 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.heroStats.map((kpi, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-xs text-slate-400 font-medium">{kpi.label}</div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono-num tracking-tight">
                {kpi.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
