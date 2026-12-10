import React, { useState } from "react";
import { X, ShieldCheck, ExternalLink, Download, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

interface CopyrightModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CopyrightModal: React.FC<CopyrightModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.certModalTitle}
    >
      <div
        className="relative w-full max-w-4xl bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="bg-slate-950 text-white px-5 py-4 flex items-center justify-between gap-3 border-b border-slate-800 shrink-0">
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-extrabold text-white truncate">
              {t.certModalTitle} · {t.heroTrustCopyright}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {t.heroTrustPatent} · {t.organization}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono-num text-slate-300 w-11 text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(2.25, +(z + 0.25).toFixed(2)))}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(1)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Reset zoom"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ms-2 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Viewer */}
        <div className="flex-1 overflow-auto p-4 sm:p-8 bg-slate-950/70 flex items-center justify-center min-h-[360px]">
          <div
            className="transition-transform duration-200 origin-top flex justify-center max-w-full"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl p-2 sm:p-4 border border-slate-300">
              <img
                src="/assets/korea-copyright-certificate.svg"
                alt={t.certModalTitle}
                className="w-full h-auto object-contain rounded"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="bg-slate-900 px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {t.heroTrustPatent} · {t.heroTrustCopyright}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/assets/korea-copyright-certificate.svg"
              download="MIRAGE_AI_Copyright_C-2026-017543.svg"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.certDownloadBtn}</span>
            </a>
            <a
              href="/assets/korea-copyright-certificate.svg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.certNewTabBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
