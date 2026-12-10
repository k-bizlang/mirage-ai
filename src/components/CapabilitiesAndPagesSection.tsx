import React, { useState } from "react";
import { ExternalLink, Maximize2 } from "lucide-react";
import { COMPANY_INFO, GUIDE_GALLERY } from "../data/content";
import { VisualAssetItem } from "../types";
import { useLanguage } from "../i18n/LanguageContext";

interface CapabilitiesAndPagesSectionProps {
  onOpenLightbox: (items: VisualAssetItem[], startIndex: number) => void;
}

type GuideTabKey = "flyer" | "admin" | "partner";

const TAB_URLS: Record<GuideTabKey, string> = {
  flyer: COMPANY_INFO.flyerDemoUrl,
  admin: COMPANY_INFO.adminDemoUrl,
  partner: COMPANY_INFO.partnerPortalUrl,
};

export const CapabilitiesAndPagesSection: React.FC<CapabilitiesAndPagesSectionProps> = ({
  onOpenLightbox,
}) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<GuideTabKey>("flyer");

  const currentMeta = t.pagesMeta[activeTab];
  const currentUrl = TAB_URLS[activeTab];

  // Combine static local image paths with localized titles & captions
  const currentItems: VisualAssetItem[] = GUIDE_GALLERY[activeTab].map((asset, idx) => ({
    ...asset,
    title: currentMeta.steps[idx]?.title || asset.title,
    caption: currentMeta.steps[idx]?.caption || asset.caption,
  }));

  return (
    <div className="bg-slate-50 border-b border-slate-200">
      {/* Section 02: 6 Core Capabilities */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 mb-12">
          <p className="text-sm font-bold text-blue-700">{t.capEyebrow}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-snug">
            {t.capTitle}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">{t.capDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.capabilities6.map((cap) => (
            <div
              key={cap.num}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-colors space-y-3"
            >
              <div className="text-xs font-mono-num font-bold text-blue-700">
                {cap.num}
              </div>
              <h3 className="text-lg font-bold text-slate-950 leading-snug">
                {cap.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 03: 3-Page Architecture & Step-by-Step Visual Manuals */}
      <section
        id="three-pages"
        className="py-16 sm:py-24 bg-[#0B1221] text-white border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-bold text-sky-400">{t.pagesEyebrow}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug">
                {t.pagesTitle}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">{t.pagesDesc}</p>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-900 border border-slate-800 self-start">
              {(["flyer", "admin", "partner"] as GuideTabKey[]).map((key) => {
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-slate-300 hover:text-white hover:bg-slate-800"
                    }`}
                  >
                    {t.pagesMeta[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Page Architecture Overview + Live Link */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-base text-slate-200 leading-relaxed">
                {currentMeta.summary}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-300">
                {currentMeta.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="font-mono-num text-xs text-sky-400 font-bold mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3 lg:border-s lg:border-slate-800 lg:ps-6">
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors whitespace-nowrap"
              >
                <span>{t.openLiveDemo}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <span className="text-xs text-slate-400 text-center lg:text-start">
                {currentMeta.urlLabel}
              </span>
            </div>
          </div>

          {/* 4-Step Visual Manual Gallery (Clickable Lightbox) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {currentItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(currentItems, idx)}
                className="group rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-blue-500 transition-all text-start flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-slate-950">
                  <img
                    src={item.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-3.5 flex items-center justify-between">
                    <span className="text-xs font-mono-num font-bold text-sky-300">
                      {item.stepLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{t.clickToZoom}</span>
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
