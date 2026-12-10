import React from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export const SummaryComparisonSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="solution" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part A: Executive Summary 3 Pillars */}
        <div className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-bold text-blue-700">{t.summaryEyebrow}</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-snug">
              {t.summaryTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t.summaryDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.summaryPillars.map((pillar) => (
              <div
                key={pillar.num}
                className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="text-xs font-mono-num font-bold text-blue-700">
                  {pillar.num}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: AS-IS vs TO-BE High-Readability Comparison Table */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
              {t.compareTitle}
            </h3>
            <span className="text-xs sm:text-sm text-slate-500">
              {t.heroTrustPrinciple}
            </span>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-sm">
                  <th className="py-4 px-6 font-bold w-48 text-start">{t.compareCategory}</th>
                  <th className="py-4 px-6 font-bold text-slate-300 text-start">{t.compareAsIs}</th>
                  <th className="py-4 px-6 font-bold text-sky-300 text-start">{t.compareToBe}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm sm:text-[15px]">
                {t.asIsToBeRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-5 px-6 font-bold text-slate-900 align-top">
                      {row.topic}
                    </td>
                    <td className="py-5 px-6 text-slate-500 align-top leading-relaxed">
                      <div className="flex items-start gap-2.5">
                        <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                        <span>{row.asIs}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-slate-900 font-medium bg-blue-50/40 align-top leading-relaxed">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                        <span>{row.toBe}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="md:hidden space-y-4">
            {t.asIsToBeRows.map((row, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                <div className="px-4 py-3 bg-slate-900 text-white font-bold text-sm">
                  {row.topic}
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <div className="text-slate-500 leading-relaxed">
                    <div className="text-xs font-bold text-slate-400 mb-1">AS-IS</div>
                    {row.asIs}
                  </div>
                  <div className="pt-3 border-t border-slate-100 text-slate-900 font-medium leading-relaxed">
                    <div className="text-xs font-bold text-blue-700 mb-1 flex items-center gap-1">
                      <ArrowRight className="w-3.5 h-3.5 rtl-flip" />
                      <span>TO-BE</span>
                    </div>
                    {row.toBe}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
