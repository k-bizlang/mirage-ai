import React from "react";
import { Phone, Mail, ExternalLink, ShieldCheck, ClipboardList } from "lucide-react";
import { COMPANY_INFO } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";
import { MirageLogo } from "./MirageLogo";

interface FooterProps {
  onOpenCopyrightModal: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCopyrightModal,
  onOpenAdmin,
}) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand & IP Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <MirageLogo size="sm" className="border-slate-700" />
              <div>
                <div className="text-base font-extrabold text-white tracking-tight">
                  {t.productName}
                </div>
                <div className="text-xs text-slate-400">
                  {t.organization} · {COMPANY_INFO.brandName}
                </div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-200 font-semibold">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.heroTrustPatent}</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>{t.heroTrustCopyright}</span>
              </div>
              <p>{t.heroTrustPrinciple}</p>
              <p>{t.operatingHours}</p>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.directCallLabel}
            </h4>
            <div className="space-y-2 text-sm">
              <a
                href={COMPANY_INFO.telLink}
                className="flex items-center gap-2 text-white hover:text-sky-300 font-mono-num font-bold transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={COMPANY_INFO.mailLink}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Live Portals & Utilities */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.footerPagesHeading}
            </h4>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={COMPANY_INFO.flyerDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <span>{t.footerLinkFlyer}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
              <a
                href={COMPANY_INFO.adminDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <span>{t.footerLinkAdmin}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
              <a
                href={COMPANY_INFO.partnerPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <span>{t.footerLinkPartner}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {t.footerRights}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenCopyrightModal}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.viewCertificateBtn}
            </button>
            <span className="text-slate-700" aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>{t.navAdminLeads}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
