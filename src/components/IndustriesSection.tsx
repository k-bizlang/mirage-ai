import React, { useState } from "react";
import { Maximize2, ArrowRight } from "lucide-react";
import { ASSET_PATHS } from "../data/content";
import { VisualAssetItem } from "../types";
import { useLanguage } from "../i18n/LanguageContext";

interface IndustriesSectionProps {
  onSelectIndustryForContact: (industryIdx: number) => void;
  onOpenLightbox: (items: VisualAssetItem[], startIndex: number) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  onSelectIndustryForContact,
  onOpenLightbox,
}) => {
  const { t } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const active = t.industries[selectedIdx] || t.industries[0];

  const industryPoster: VisualAssetItem[] = [
    {
      id: "ind-flyer-2",
      src: ASSET_PATHS.flyer2,
      title: `MIRAGE AI — ${t.indPosterLabel}`,
      caption: t.indTitle,
      category: "flyer",
      stepLabel: t.indPosterLabel,
    },
  ];

  return (
    <section id="industries" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-bold text-blue-700">{t.indEyebrow}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-snug">
            {t.indTitle}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">{t.indDesc}</p>
        </div>

        {/* Interactive Industry Tabs */}
        <div className="flex flex-wrap gap-2">
          {t.industries.map((ind, idx) => {
            const isActive = idx === selectedIdx;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                {ind.name}
              </button>
            );
          })}
        </div>

        {/* Main Content Grid: Left Scenario Detail + Right Visual Poster */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Scenario Detail */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="text-xs font-bold text-blue-700">
                  {active.name} · {active.recommendedPlan}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 leading-snug">
                  {active.headline}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-500">{t.indPainLabel}</div>
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {active.painPoint}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-bold text-blue-700">{t.indSolutionLabel}</div>
                  <p className="text-sm sm:text-[15px] text-slate-900 font-medium leading-relaxed">
                    {active.solution}
                  </p>
                </div>
              </div>

              {/* Conversation preview */}
              <div className="pt-5 border-t border-slate-200 space-y-4">
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-500">{t.indSampleCustomer}</div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200 text-sm sm:text-[15px] text-slate-800 font-medium leading-relaxed">
                    “{active.sampleQ}”
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-blue-700">{t.indSampleAi}</div>
                  <div className="p-4 rounded-xl bg-slate-900 text-slate-100 text-sm sm:text-[15px] leading-relaxed">
                    “{active.sampleA}”
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                {t.heroTrustPrinciple}
              </span>
              <button
                type="button"
                onClick={() => onSelectIndustryForContact(selectedIdx)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.heroCtaTrial}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" />
              </button>
            </div>
          </div>

          {/* Right Poster: flyer_2.png clickable zoom */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onOpenLightbox(industryPoster, 0)}
              className="group relative w-full h-full min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-600 bg-slate-100 transition-all block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <img
                src={ASSET_PATHS.flyer2}
                alt={t.indPosterLabel}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-4 flex items-center justify-between text-white">
                <span className="text-xs font-bold">{t.indPosterLabel}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{t.clickToZoom}</span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
