import React from "react";
import { 
  Check, 
  Sparkles, 
  Phone, 
  ArrowRight, 
  ShieldCheck, 
  MessageCircle, 
  CheckCircle2, 
  HelpCircle,
  Clock,
  Layers,
  Wrench
} from "lucide-react";
import { 
  COMPANY_INFO, 
  COPYRIGHT_DETAILS 
} from "../data/content";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing" className="py-16 sm:py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white border-b border-slate-800 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/15 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-sky-400 text-xs sm:text-sm font-black shadow-inner">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>투명하고 합리적인 공식 이용 요금</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            서비스 이용 요금 안내
          </h2>

          <p className="text-sm sm:text-base text-slate-300">
            복잡한 플랜 구분 없이, 모든 사업장에 꼭 필요한 맞춤형 AI 자동 응대를 가장 합리적인 단일 비용으로 제공합니다.
          </p>
        </div>

        {/* Main Simple Pricing Card */}
        <div className="rounded-3xl bg-slate-900/90 border-2 border-blue-500/40 p-6 sm:p-10 lg:p-12 shadow-2xl shadow-blue-950/60 backdrop-blur-xl mb-10">
          
          {/* Top Banner Tag */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-sky-400 font-bold">
                AI
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  MIRAGE AI 비즈니스 통합 솔루션
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  기업 전용 RAG 엔진 · 24시간 실시간 고객 문의 응대
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs sm:text-sm font-black">
              <CheckCircle2 className="w-4 h-4" />
              <span>약정기간 없음</span>
            </div>
          </div>

          {/* 3 Core Pricing Pillars: 설치비 100만원 / 월 유지관리비 10만원 / 약정기간 없음 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            
            {/* 1. 설치비 100만원 */}
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-6 text-center space-y-3 relative hover:border-blue-500/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-sky-400 flex items-center justify-center mx-auto">
                <Wrench className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-400 block">초기 구축비 (최초 1회)</span>
              <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                설치비 <span className="text-sky-400">100만원</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pt-1">
                사업장 맞춤형 FAQ &amp; 매뉴얼 데이터 RAG 연동, 채널(홈페이지·카카오톡) 임베딩 및 최적화
              </p>
            </div>

            {/* 2. 월 유지관리비 10만원 */}
            <div className="rounded-2xl bg-gradient-to-b from-blue-950/40 to-slate-950/80 border-2 border-blue-500/60 p-6 text-center space-y-3 relative shadow-lg shadow-blue-500/10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-black px-3 py-0.5 rounded-full shadow">
                월 정기 관리
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-blue-200 block">월간 클라우드 운영</span>
              <div className="text-3xl sm:text-4xl font-black text-amber-300 tracking-tight">
                월 <span className="text-white">10만원</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                24시간 365일 무중단 AI 클라우드 인프라 호스팅, 실시간 응답 모니터링 및 시나리오 지속 업데이트
              </p>
            </div>

            {/* 3. 약정기간 없음 */}
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-6 text-center space-y-3 relative hover:border-emerald-500/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-400 block">계약 부담 제로</span>
              <div className="text-3xl sm:text-4xl font-black text-emerald-300 tracking-tight">
                약정기간 없음
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pt-1">
                의무 사용 기간이나 해지 위약금이 일체 없어 부담 없이 필요한 기간 동안 자유롭게 이용 가능
              </p>
            </div>

          </div>

          {/* User Requested Required Notice Highlight Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-500/10 border-2 border-amber-400/50 text-amber-100 space-y-2 mb-8">
            <div className="flex items-center gap-2 text-sm sm:text-base font-black text-amber-300">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
              <span>도입 상세 안내</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm sm:text-base font-bold">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-950/60 border border-amber-400/30">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>구체적인 사항은 최종 견적 요청 하세요</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-950/60 border border-amber-400/30">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>자세한 사항은 전화 상담 하세요</span>
              </div>
            </div>
          </div>

          {/* Action Call-to-Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Primary Action Button */}
            <button
              id="pricing-quote-request-btn"
              onClick={() => onSelectPlan("MIRAGE AI 맞춤 도입 (설치비 100만원 / 월 10만원)")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm sm:text-base font-black text-white bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 transition-all active:scale-95"
            >
              <span>최종 견적 요청 및 무료 상담 신청</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Direct Phone / Kakao Consultation Button */}
            <a
              id="pricing-call-consult-btn"
              href={COMPANY_INFO.telLink}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-bold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border-2 border-slate-700 hover:border-slate-500 rounded-xl transition-all active:scale-95 group"
              title="전화 상담 및 카톡 연결"
            >
              <Phone className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span>직통전화 · 카톡연락: <strong className="text-white font-mono">{COMPANY_INFO.phone}</strong></span>
            </a>
          </div>

        </div>

        {/* Copyright Footer Ribbon */}
        <div className="py-3 px-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">{COMPANY_INFO.name}</span>
            <span>|</span>
            <span>{COMPANY_INFO.copyrightHolder}</span>
          </div>
          <div className="font-mono text-sky-400 font-bold">
            {COPYRIGHT_DETAILS.registrationNumber} (한국저작권위원회 정식 등록)
          </div>
        </div>

      </div>
    </section>
  );
};
