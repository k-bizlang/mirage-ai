import React from "react";
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  Building,
  Phone,
  Check
} from "lucide-react";
import { COMPANY_INFO, COPYRIGHT_DETAILS } from "../data/content";
import { MirageLogo } from "./MirageLogo";
import { NativeSimulator } from "./NativeSimulator";

interface HeroSectionProps {
  onScrollToContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToContact }) => {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white pt-8 pb-16 sm:pt-14 sm:pb-24 border-b border-slate-800">
      {/* Dynamic Background Glow & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[300px] bg-blue-600/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[300px] bg-indigo-600/15 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call-to-Actions */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Top Badge Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-extrabold tracking-wide shadow-sm backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>⚡ 코드 한 줄 위젯 장착 · 모바일 대화형 전단지 동시 지원</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.15rem] font-black tracking-tight leading-[1.25] text-white">
                홈페이지엔 24시간 AI 상담 위젯, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-300">
                  손안엔 살아서 대화하는 디지털 전단지.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 pt-2 font-normal">
                수백만 원 들여 홈페이지를 새로 만들 필요가 없습니다. 기존 웹사이트나 블로그에는 코드 한 줄로 상담 AI 위젯을 즉시 장착하고, 카카오톡·SNS 배포용으로는 보는 즉시 말풍선 대화와 예약이 연결되는 대화형 디지털 전단지를 구축해 드립니다.
              </p>
            </div>

            {/* Core Value Checklist Pill Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold">
              <div className="flex items-center gap-2 bg-emerald-950/60 px-3.5 py-2 rounded-xl border border-emerald-500/40 text-emerald-300 shadow-sm">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>기존 홈페이지 1줄 즉시 장착</span>
              </div>
              <div className="flex items-center gap-2 bg-indigo-950/60 px-3.5 py-2 rounded-xl border border-indigo-500/40 text-indigo-300 shadow-sm">
                <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>9:16 모바일 풀스크린 전단지</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-950/60 px-3.5 py-2 rounded-xl border border-blue-500/40 text-sky-300 shadow-sm">
                <Check className="w-4 h-4 text-sky-400 shrink-0" />
                <span>365일 24시간 무중단 고객 응대</span>
              </div>
              <div className="flex items-center gap-2 bg-amber-950/60 px-3.5 py-2 rounded-xl border border-amber-500/40 text-amber-300 shadow-sm">
                <Check className="w-4 h-4 text-amber-400 shrink-0" />
                <span>실시간 구글 시트·캘린더 자동 예약</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5">
              <button
                id="hero-free-consult-btn"
                onClick={onScrollToContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-400 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all active:scale-95 group cursor-pointer"
              >
                <span>최종 견적 요청 및 무료 상담 신청</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* 모바일 대화형 전단지 열람 및 다운로드 버튼 */}
              <a 
                href="https://mirage-ai-widget.pages.dev/flyer_9.html" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0284C7",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "14px",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)"
                }}
                className="w-full sm:w-auto hover:brightness-110 transition-all active:scale-95 justify-center text-center"
                title="모바일 대화형 전단지 열람 및 다운로드"
              >
                📱 모바일 대화형 전단지 체험 및 다운로드
              </a>

              <a
                href="#cases"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-xl transition-all active:scale-95 hover:border-slate-600"
              >
                <span>6대 업종 체험 데모 보기</span>
              </a>
            </div>

            {/* Conversion trust subtext */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                ✓ 3분 간편 접수
              </span>
              <span>•</span>
              <span>우리 사업장 맞춤 무료 시연 제공</span>
              <span>•</span>
              <span>설치비 100만원 · 월 12만원 · 약정 없음</span>
            </div>

            {/* Representative & Direct Tel Info */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 border-t border-slate-800/80">
              <span className="flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-blue-400" />
                <span>지속가능경영연구원 (대표자: <strong className="text-white">{COMPANY_INFO.representative} 대표</strong>)</span>
              </span>
              <span className="text-slate-600">|</span>
              <a href={COMPANY_INFO.telLink} className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-semibold text-slate-200">직통전화 · 카톡연락: <strong className="text-white font-mono">{COMPANY_INFO.phone}</strong></span>
              </a>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>저작권 등록: <strong className="text-slate-200 font-mono">{COPYRIGHT_DETAILS.registrationNumber}</strong></span>
              </span>
            </div>

          </div>

          {/* Right Column: Native Interactive Smartphone Simulator (Zero Iframe, Instant Load) */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center">
            <NativeSimulator />
          </div>

        </div>
      </div>
    </section>
  );
};
