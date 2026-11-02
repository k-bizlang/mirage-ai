import React, { useState } from "react";
import { 
  Bot, 
  User, 
  Sparkles,
  FileCheck
} from "lucide-react";
import { DEEP_SCENARIOS } from "../data/content";

interface CasesSectionProps {
  onOpenConsultant?: () => void;
  onScrollToContact: () => void;
}

export const CasesSection: React.FC<CasesSectionProps> = ({ onScrollToContact }) => {
  const [selectedScenarioTab, setSelectedScenarioTab] = useState<string>("medical");

  const activeScenario = DEEP_SCENARIOS.find((s) => s.id === selectedScenarioTab) || DEEP_SCENARIOS[0];

  return (
    <section id="cases" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-100/70 text-blue-700 text-xs font-bold uppercase tracking-wider border border-blue-200/60">
            <span>3. 적용사례 (Case Studies)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            다양한 업종에서 이미 시작하고 있습니다
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            실제 현장에서 고객이 묻는 질문에 정확하게 답변하고 상담 및 매출로 연결합니다.
          </p>
        </div>

        {/* 모바일 대화형 전단지 전용 체험 및 다운로드 퀵 바 */}
        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-sky-900/10 via-blue-900/10 to-indigo-900/10 border-2 border-sky-400/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-sm font-black text-slate-900">
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping"></span>
              <span>스마트폰 9:16 풀스크린 대화형 디지털 전단지 라이브 체험</span>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              카카오톡 및 SNS 배포 시 고객이 화면을 터치하며 실시간 말풍선 상담과 예약을 진행하는 신개념 전단지입니다.
            </p>
          </div>

          {/* 모바일 대화형 전단지 열람 및 다운로드 버튼 */}
          <a href="https://mirage-ai-widget.pages.dev/flyer_9.html" 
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
             className="shrink-0 hover:brightness-110 transition-all active:scale-95"
             title="모바일 대화형 전단지 열람 및 다운로드"
          >
             📱 모바일 대화형 전단지 체험 및 다운로드
          </a>
        </div>

        {/* MIRAGE AI 6대 업종 체험 쇼케이스 섹션 */}
        <div className="mb-14 w-full overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200/80">
          <iframe 
            src="https://mirage-ai-widget.pages.dev/demo.html" 
            style={{ 
              width: "100%", 
              height: "880px", 
              border: "none", 
              borderRadius: "16px", 
              boxShadow: "0 8px 24px rgba(0,0,0,0.06)" 
            }}
            title="MIRAGE AI 6대 업종 체험 데모"
            className="w-full"
          />
        </div>

        {/* Deep Industry Scenarios (24시간 AI 상담) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>MIRAGE AI 전문 지식베이스(RAG) 특화 솔루션</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                산업군별 심층 전문 AI 페르소나 설계
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-medium bg-slate-100 px-3 py-1.5 rounded-lg">
              고객사 내부 매뉴얼·사내 규정 100% 반영
            </span>
          </div>

          {/* Scenario Tab Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
            {DEEP_SCENARIOS.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => setSelectedScenarioTab(scenario.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  selectedScenarioTab === scenario.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {scenario.title}
              </button>
            ))}
          </div>

          {/* Active Scenario Details */}
          <div className="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
              <div>
                <span className="text-xs font-bold text-slate-500 block">전환 페르소나:</span>
                <span className="text-sm sm:text-base font-extrabold text-blue-700">
                  {activeScenario.persona}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {activeScenario.keywords.map((kw, idx) => (
                  <span key={idx} className="text-[11px] bg-white border border-slate-200 px-2 py-0.5 rounded-md font-mono text-slate-700">
                    #{kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Live Q&A Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-1.5">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-400" /> 고객 질문 예시
                </span>
                <p className="text-slate-900 font-semibold leading-relaxed">
                  "{activeScenario.sampleQ}"
                </p>
              </div>

              <div className="bg-blue-50/80 p-4 rounded-xl border border-blue-200/80 space-y-1.5">
                <span className="text-xs font-bold text-blue-700 flex items-center gap-1">
                  <Bot className="w-3.5 h-3.5 text-blue-600" /> MIRAGE AI 표준 응대 로직
                </span>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {activeScenario.sampleA}
                </p>
              </div>
            </div>

            {/* Rule Summary */}
            <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-600">
              <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                <strong>핵심 설계 규칙:</strong> {activeScenario.ruleSummary}
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
