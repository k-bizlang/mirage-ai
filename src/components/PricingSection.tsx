import React, { useState } from "react";
import { Check, Maximize2, ArrowRight } from "lucide-react";
import { PROPOSAL_GALLERY } from "../data/content";
import { VisualAssetItem } from "../types";
import { useLanguage } from "../i18n/LanguageContext";

interface PricingSectionProps {
  onSelectPlan: (planId: "basic" | "pro" | "premium", contractMonths: number) => void;
  onOpenLightbox: (items: VisualAssetItem[], startIndex: number) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPlan,
  onOpenLightbox,
}) => {
  const { t, formatKRW } = useLanguage();
  const [selectedMonths, setSelectedMonths] = useState<number>(12);

  const activeDiscount =
    t.discountTiers.find((d) => d.months === selectedMonths) || t.discountTiers[0];

  const getDiscountedSetup = (planId: "basic" | "pro" | "premium"): number => {
    if (planId === "basic") return activeDiscount.basicSetup;
    if (planId === "pro") return activeDiscount.proSetup;
    return activeDiscount.premiumSetup;
  };

  // Combine static local proposal image paths with localized titles/captions
  const localizedProposals: VisualAssetItem[] = PROPOSAL_GALLERY.map((asset, idx) => ({
    ...asset,
    stepLabel: t.proposalSheets[idx]?.stepLabel || asset.stepLabel,
    title: t.proposalSheets[idx]?.title || asset.title,
    caption: t.proposalSheets[idx]?.caption || asset.caption,
  }));

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-bold text-blue-700">{t.pricingEyebrow}</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-snug">
              {t.pricingTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{t.pricingDesc}</p>
          </div>

          {/* Interactive Contract Term Selector */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-600">
              {t.discountSimLabel} ·{" "}
              <span className="text-blue-700">
                {t.discountRateLabel} {activeDiscount.discountRate}%
              </span>
            </div>
            <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white border border-slate-200">
              {t.discountTiers.map((tier) => {
                const isSelected = tier.months === selectedMonths;
                return (
                  <button
                    key={tier.months}
                    type="button"
                    onClick={() => setSelectedMonths(tier.months)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                  >
                    {tier.months} {t.monthsUnit}
                    {tier.discountRate > 0 ? ` (-${tier.discountRate}%)` : ""}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-Tier Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {t.plans.map((plan) => {
            const discountedSetup = getDiscountedSetup(plan.id);
            const saved = plan.setupFee - discountedSetup;
            const isRec = Boolean(plan.isRecommended);

            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                  isRec
                    ? "bg-[#0B1221] text-white border-2 border-blue-500 shadow-lg"
                    : "bg-white text-slate-900 border border-slate-200"
                }`}
              >
                <div className="space-y-6">
                  {/* Top metadata line */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className={isRec ? "text-sky-300" : "text-slate-500"}>
                        {plan.target}
                      </span>
                      {isRec && (
                        <span className="text-amber-300">{t.recommendedBadge}</span>
                      )}
                    </div>
                    <h3 className="text-2xl font-extrabold tracking-tight">
                      {plan.name}
                    </h3>
                  </div>

                  {/* Pricing figures */}
                  <div
                    className={`py-5 border-y space-y-3 ${
                      isRec ? "border-slate-800" : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-xs font-semibold ${
                          isRec ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {t.monthlyFeeLabel} ({t.vatExcludedShort})
                      </span>
                      <div className="text-2xl sm:text-3xl font-extrabold font-mono-num">
                        {formatKRW(plan.monthlyFee)}
                        <span className="text-xs font-normal opacity-75">
                          {" "}
                          {t.perMonthUnit}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-xs font-semibold ${
                          isRec ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {activeDiscount.discountRate > 0
                          ? `${t.discountedSetupPrefix} (${selectedMonths} ${t.monthsUnit} -${activeDiscount.discountRate}%)`
                          : t.setupFeeLabel}
                      </span>
                      <div className="text-end">
                        {saved > 0 && (
                          <span className="text-xs font-mono-num line-through opacity-55 me-2">
                            {formatKRW(plan.setupFee)}
                          </span>
                        )}
                        <span
                          className={`text-lg font-extrabold font-mono-num ${
                            saved > 0
                              ? isRec
                                ? "text-amber-300"
                                : "text-blue-700"
                              : ""
                          }`}
                        >
                          {formatKRW(discountedSetup)}
                        </span>
                      </div>
                    </div>

                    {plan.setupFeeNote && (
                      <div
                        className={`text-xs ${
                          isRec ? "text-sky-300" : "text-blue-700"
                        } font-medium`}
                      >
                        ※ {plan.setupFeeNote}
                      </div>
                    )}
                  </div>

                  {/* Core Specs */}
                  <dl className="space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className={isRec ? "text-slate-400" : "text-slate-500"}>
                        {t.specAiQuota}
                      </dt>
                      <dd className="font-bold font-mono-num text-end">
                        {plan.monthlyAiQuota}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className={isRec ? "text-slate-400" : "text-slate-500"}>
                        {t.specReservation}
                      </dt>
                      <dd className="font-semibold text-end">
                        {plan.reservationText}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className={isRec ? "text-slate-400" : "text-slate-500"}>
                        {t.specCapacity}
                      </dt>
                      <dd className="font-semibold text-end">
                        {plan.capacityText}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className={isRec ? "text-slate-400" : "text-slate-500"}>
                        {t.specExternal}
                      </dt>
                      <dd className="font-semibold text-end">
                        {plan.externalWidget}
                      </dd>
                    </div>
                  </dl>

                  {/* Highlights */}
                  <ul
                    className={`pt-4 border-t space-y-2 text-sm ${
                      isRec ? "border-slate-800 text-slate-200" : "border-slate-100 text-slate-700"
                    }`}
                  >
                    {plan.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isRec ? "text-sky-400" : "text-blue-700"
                          }`}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id, selectedMonths)}
                    className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isRec
                        ? "bg-blue-600 hover:bg-blue-500 text-white"
                        : "bg-slate-900 hover:bg-slate-800 text-white"
                    }`}
                  >
                    <span>{t.selectPlanBtn}</span>
                    <ArrowRight className="w-4 h-4 rtl-flip" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Long-Term Contract Discount Full Table (VAT Excluded) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                {t.discountTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.discountDesc}</p>
            </div>
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              {t.vatNotice}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b-2 border-slate-900 text-xs sm:text-sm text-slate-600">
                  <th className="py-3.5 px-4 font-bold text-start">{t.discountColTerm}</th>
                  <th className="py-3.5 px-4 font-bold text-start">{t.discountColRate}</th>
                  <th className="py-3.5 px-4 font-bold text-end">{t.discountColBasic}</th>
                  <th className="py-3.5 px-4 font-bold text-end text-blue-700">
                    {t.discountColPro}
                  </th>
                  <th className="py-3.5 px-4 font-bold text-end">{t.discountColPremium}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {t.discountTiers.map((row) => {
                  const isHighlighted = row.months === selectedMonths;
                  return (
                    <tr
                      key={row.months}
                      onClick={() => setSelectedMonths(row.months)}
                      className={`cursor-pointer transition-colors ${
                        isHighlighted ? "bg-blue-50/70 font-bold" : "hover:bg-slate-50"
                      }`}
                    >
                      <td className="py-4 px-4 text-slate-950 font-semibold">
                        {row.label}
                        {row.badge && (
                          <span className="ms-2 text-xs font-bold text-blue-700">
                            · {row.badge}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 font-mono-num font-bold text-blue-700">
                        {row.discountRate === 0
                          ? t.discountStandardText
                          : `${row.discountRate}${t.discountOffSuffix}`}
                      </td>
                      <td className="py-4 px-4 font-mono-num text-end text-slate-800">
                        {formatKRW(row.basicSetup)}
                      </td>
                      <td className="py-4 px-4 font-mono-num text-end text-blue-800 font-bold">
                        {formatKRW(row.proSetup)}
                      </td>
                      <td className="py-4 px-4 font-mono-num text-end text-slate-800">
                        {formatKRW(row.premiumSetup)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* External Channel Widgets & Optional Support */}
        <div className="space-y-5">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
            {t.addonsTitle}
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {t.externalAddons.map((group, gIdx) => (
              <div
                key={gIdx}
                className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
              >
                <h4 className="text-base font-bold text-slate-950 pb-3 border-b border-slate-100">
                  {group.category}
                </h4>
                <div className="divide-y divide-slate-100">
                  {group.items.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-0.5">
                        <div className="text-sm font-bold text-slate-900">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500 leading-relaxed">
                          {item.note}
                        </div>
                      </div>
                      <div className="text-sm font-extrabold font-mono-num text-blue-700 whitespace-nowrap shrink-0">
                        {item.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Official Proposal & Pricing 5-Image Visual Deck */}
        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
              {t.proposalGalleryTitle}
            </h3>
            <p className="text-sm text-slate-600">{t.proposalGalleryDesc}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {localizedProposals.map((sheet, idx) => (
              <button
                key={sheet.id}
                type="button"
                onClick={() => onOpenLightbox(localizedProposals, idx)}
                className="group rounded-2xl overflow-hidden bg-white border border-slate-200 hover:border-blue-600 transition-all text-start flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-slate-900">
                  <img
                    src={sheet.src}
                    alt={sheet.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-3 flex items-center justify-between text-white">
                    <span className="text-[11px] font-bold text-sky-300">
                      {sheet.stepLabel}
                    </span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="p-3.5 space-y-1 flex-1">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {sheet.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
