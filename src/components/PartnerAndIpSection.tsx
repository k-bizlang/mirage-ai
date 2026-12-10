import React from "react";
import { ExternalLink, ShieldCheck, Check, ArrowRight, FileCheck2 } from "lucide-react";
import { ASSET_PATHS, COMPANY_INFO } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";

interface PartnerAndIpSectionProps {
  onPartnerInquiry: () => void;
  onOpenCopyrightModal: () => void;
}

export const PartnerAndIpSection: React.FC<PartnerAndIpSectionProps> = ({
  onPartnerInquiry,
  onOpenCopyrightModal,
}) => {
  const { t } = useLanguage();

  return (
    <section id="partners" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Partner & Ecosystem Collaboration */}
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-bold text-blue-700">{t.partnerEyebrow}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-snug">
                {t.partnerTitle}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{t.partnerDesc}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.partnerPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-sm font-bold border border-slate-300 transition-colors whitespace-nowrap"
              >
                <span>{t.partnerPortalBtn}</span>
                <ExternalLink className="w-4 h-4 text-blue-700" />
              </a>
              <button
                type="button"
                onClick={onPartnerInquiry}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.partnerInquiryBtn}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.partnerRoles.map((item, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 space-y-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-blue-700">
                    0{idx + 1} · {item.badge}
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-950">
                    {item.role}
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
                <ul className="pt-3 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Intellectual Property (Patent + Copyright + Brand Logo) */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3 flex justify-center">
            <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 p-2">
              <img
                src={ASSET_PATHS.logo}
                alt="MIRAGE AI"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-9 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700">
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {t.organization} · {COMPANY_INFO.brandName}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                {t.ipSectionTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.ipSectionDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.ipPatentBoxLabel}
                </div>
                <div className="text-base sm:text-lg font-extrabold font-mono-num text-slate-950">
                  {t.heroTrustPatent}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {t.ipCopyrightBoxLabel}
                </div>
                <div className="text-base sm:text-lg font-extrabold font-mono-num text-slate-950">
                  {t.heroTrustCopyright}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="text-xs sm:text-sm text-slate-500">
                {t.heroTrustPrinciple}
              </span>
              <button
                type="button"
                onClick={onOpenCopyrightModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4 text-sky-400" />
                <span>{t.viewCertificateBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
