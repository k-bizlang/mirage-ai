import React from "react";
import { Maximize2 } from "lucide-react";
import { PROPOSAL_GALLERY } from "../data/content";
import { VisualAssetItem } from "../types";
import { useLanguage } from "../i18n/LanguageContext";

interface OnboardingSectionProps {
  onOpenLightbox: (items: VisualAssetItem[], startIndex: number) => void;
}

export const OnboardingSection: React.FC<OnboardingSectionProps> = ({
  onOpenLightbox,
}) => {
  const { t } = useLanguage();

  const localizedProposals: VisualAssetItem[] = PROPOSAL_GALLERY.map((asset, idx) => ({
    ...asset,
    stepLabel: t.proposalSheets[idx]?.stepLabel || asset.stepLabel,
    title: t.proposalSheets[idx]?.title || asset.title,
    caption: t.proposalSheets[idx]?.caption || asset.caption,
  }));

  const checklistSheet = localizedProposals[4]; // 5.도입_전_고객님_준비사항.webp

  return (
    <section id="onboarding" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part A: 6 Preparation Items + Visual Checklist Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-bold text-blue-700">{t.prepEyebrow}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-snug">
                {t.prepTitle}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{t.prepDesc}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {t.checklist6.map((item) => (
                <div
                  key={item.num}
                  className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="text-xs font-mono-num font-bold text-blue-700">
                    {item.num}
                  </div>
                  <h3 className="text-base font-bold text-slate-950 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Clickable 5.도입_전_고객님_준비사항.webp */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onOpenLightbox(localizedProposals, 4)}
              className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-600 bg-slate-900 transition-all block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="aspect-[9/16] w-full overflow-hidden">
                <img
                  src={checklistSheet.src}
                  alt={checklistSheet.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4 flex items-center justify-between text-white">
                <span className="text-xs font-bold">{t.prepImageCaption}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{t.clickToZoom}</span>
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Part B: 5-Step Rapid Build Process */}
        <div className="pt-12 border-t border-slate-200 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
              {t.processTitle}
            </h3>
            <p className="text-sm sm:text-base text-slate-600">{t.processDesc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {t.process5.map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
              >
                <div className="text-xs font-mono-num font-bold text-blue-700">
                  {step.step}
                </div>
                <h4 className="text-base font-bold text-slate-950">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
