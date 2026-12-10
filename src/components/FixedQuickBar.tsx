import React from "react";
import { MessageSquare, ArrowUp, Phone } from "lucide-react";
import { COMPANY_INFO } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";

interface FixedQuickBarProps {
  showBackToTop: boolean;
  onScrollToTop: () => void;
  onOpenAiConsultant: () => void;
}

export const FixedQuickBar: React.FC<FixedQuickBarProps> = ({
  showBackToTop,
  onScrollToTop,
  onOpenAiConsultant,
}) => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-5 end-4 sm:bottom-7 sm:end-7 z-40 flex flex-col items-end gap-2.5">
      {showBackToTop && (
        <button
          type="button"
          onClick={onScrollToTop}
          className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 shadow-lg flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <div className="flex items-center gap-2">
        <a
          href={COMPANY_INFO.telLink}
          className="w-11 h-11 rounded-full bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 shadow-lg flex items-center justify-center transition-colors"
          title={`${t.phoneLabel}: ${COMPANY_INFO.phone}`}
          aria-label={t.phoneLabel}
        >
          <Phone className="w-4 h-4 text-blue-700" />
        </a>

        <button
          type="button"
          onClick={onOpenAiConsultant}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-blue-700 hover:bg-blue-800 text-white shadow-xl transition-colors cursor-pointer whitespace-nowrap"
          aria-label={t.floatingAiBtn}
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span className="text-xs sm:text-sm font-bold">{t.floatingAiBtn}</span>
        </button>
      </div>
    </div>
  );
};
