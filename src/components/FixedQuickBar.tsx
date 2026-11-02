import React, { useState } from "react";
import { Phone, Sparkles, ExternalLink, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "../data/content";
import { MirageLogo } from "./MirageLogo";

interface FixedQuickBarProps {
  onOpenConsultant?: () => void;
}

export const FixedQuickBar: React.FC<FixedQuickBarProps> = () => {
  const [isMinimized, setIsMinimized] = useState(false);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside aria-label="빠른 실행 바" className="fixed bottom-0 sm:bottom-3 left-0 right-0 z-40 px-2 sm:px-4 pointer-events-none transition-all duration-300">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        
        {/* Minimized Toggle Header */}
        {isMinimized ? (
          <div className="bg-slate-900/95 backdrop-blur-md text-white border border-slate-700 shadow-2xl rounded-t-2xl sm:rounded-2xl px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-xs font-bold">
              <MirageLogo size="xs" />
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-200">[MIRAGE AI] 24시간 실시간 고객응대 &amp; 빠른 상담</span>
            </div>
            <button
              onClick={() => setIsMinimized(false)}
              className="flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-white bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors cursor-pointer"
            >
              <span>빠른 실행 열기</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="bg-white/95 backdrop-blur-xl border-2 border-blue-500/80 shadow-2xl shadow-blue-900/20 rounded-t-2xl sm:rounded-2xl px-4 py-3 sm:py-3.5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              
              {/* Guidance Text */}
              <div className="flex items-start sm:items-center gap-3">
                <MirageLogo size="sm" />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 text-[11px] font-black bg-blue-600 text-white rounded-md">
                      24시간 무중단
                    </span>
                    <span className="text-xs sm:text-sm font-black text-slate-900 tracking-tight">
                      MIRAGE AI 고객응대 솔루션
                    </span>
                    <button
                      onClick={() => setIsMinimized(true)}
                      className="ml-auto md:hidden text-slate-400 hover:text-slate-700 p-1"
                      title="접기"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-tight">
                    기존 홈페이지 코드 1줄 위젯 장착 &amp; 모바일 대화형 디지털 전단지 실시간 상담
                  </p>
                </div>
              </div>

              {/* Action Buttons: Phone Call & 24h AI Chat & Quote */}
              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                {/* Button 1: 전화 상담 */}
                <a
                  href={COMPANY_INFO.telLink}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/90 text-slate-800 text-xs sm:text-sm font-bold border border-slate-300 shadow-xs transition-all active:scale-95 group"
                  title="직통전화 상담"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-600 group-hover:scale-110 transition-transform" />
                  <span className="truncate">{COMPANY_INFO.phone}</span>
                </a>

                {/* Button 2: 최종 견적 및 무료 상담 신청 */}
                <button
                  onClick={scrollToContact}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  <span>최종 견적 문의</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {/* Button 3: 24시간 AI 상담 실시간 대화 */}
                <a
                  id="fixed-bar-ai-chat-btn"
                  href={COMPANY_INFO.aiChat24hUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-black shadow-lg shadow-blue-600/30 transition-all active:scale-95 group border border-blue-400/40"
                  title="24시간 AI 상담 실시간 1:1 대화방으로 즉시 연결됩니다"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 animate-pulse shrink-0" />
                  <span className="truncate">24시간 AI 상담</span>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-100 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </a>

                {/* Minimize on desktop */}
                <button
                  onClick={() => setIsMinimized(true)}
                  className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  title="하단 바 최소화"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </aside>
  );
};
