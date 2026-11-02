import React from "react";
import { 
  KeyRound, 
  FileSpreadsheet, 
  MessagesSquare, 
  ShieldCheck, 
  SlidersHorizontal, 
  Video, 
  CheckCircle2, 
  ArrowRight, 
  FolderDown, 
  ExternalLink,
  Sparkles,
  ClipboardCheck,
  Code2,
  Smartphone,
  Check,
  AlertCircle
} from "lucide-react";
import { ADOPTION_GUIDE_DATA, COMPANY_INFO } from "../data/content";

interface AdoptionGuideSectionProps {
  onScrollToContact: () => void;
}

export const AdoptionGuideSection: React.FC<AdoptionGuideSectionProps> = ({ onScrollToContact }) => {
  const { checklistTitle, checklistDescription, checklistItems, notice } = ADOPTION_GUIDE_DATA;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "KeyRound":
        return <KeyRound className="w-5 h-5 text-blue-400" />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className="w-5 h-5 text-indigo-400" />;
      case "MessagesSquare":
        return <MessagesSquare className="w-5 h-5 text-sky-400" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case "SlidersHorizontal":
        return <SlidersHorizontal className="w-5 h-5 text-amber-400" />;
      case "Video":
        return <Video className="w-5 h-5 text-rose-400" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <section id="adoption-guide" className="py-16 sm:py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white border-b border-slate-800 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[300px] bg-blue-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[300px] bg-amber-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-sky-400 text-xs sm:text-sm font-black shadow-inner">
            <ClipboardCheck className="w-4 h-4 text-sky-400" />
            <span>도입 및 구축 안내</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white">
            장착 안내 및 도입 방식 가이드
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 font-medium max-w-3xl mx-auto leading-relaxed">
            사업장 환경에 맞춰 가장 빠르고 직관적인 2단계 방식으로 구축됩니다.
          </p>
        </div>

        {/* 2-Step Architecture Cards (User Request 3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          
          {/* Step 1: 홈페이지 및 블로그 장착용 위젯 */}
          <div className="relative rounded-3xl bg-slate-900/90 border-2 border-blue-500/50 p-6 sm:p-8 shadow-2xl shadow-blue-950/60 backdrop-blur-md flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black tracking-wide">
                  기본 필수 구축
                </span>
                <span className="text-xs text-sky-400 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> 5분 즉시 장착
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 text-sky-400 flex items-center justify-center shrink-0">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 block">1단계 도입 방식</span>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    홈페이지 및 블로그 장착용 위젯
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                제공해 드리는 1줄의 스크립트 코드를 기존 홈페이지 관리 업체(또는 개발자)에 전달하시면 5분 만에 즉시 장착됩니다. 네이버 블로그나 카페의 경우 위젯 링크 버튼으로 손쉽게 부착할 수 있습니다.
              </p>

              <div className="space-y-2 pt-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>복잡한 홈페이지 리뉴얼이나 신규 제작 불필요</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>워드프레스, 아임웹, 카페24, 독립몰 100% 호환</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>설치비 100만원 · 월 12만원 기본 적용</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>기존 사이트 영향도 0%</span>
              <span className="text-sky-400 font-semibold">전용 위젯 코드 제공</span>
            </div>
          </div>

          {/* Step 2: 모바일 대화형 디지털 전단지 (선택 옵션) */}
          <div className="relative rounded-3xl bg-slate-900/90 border-2 border-indigo-500/50 p-6 sm:p-8 shadow-2xl shadow-indigo-950/60 backdrop-blur-md flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black tracking-wide">
                  선택 옵션 · 별도 견적
                </span>
                <span className="text-xs text-indigo-300 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> 9:16 모바일 풀스크린
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center shrink-0">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 block">2단계 확장 옵션</span>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    모바일 대화형 디지털 전단지
                  </h3>
                </div>
              </div>

              <div className="space-y-3 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                    디자인 및 장착용 위젯 구성은 기본적으로 <strong>'홈페이지 및 블로그 장착용 위젯'</strong>이 먼저 구축된 후 장착이 가능합니다.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    카카오톡/SNS 전송용 9:16 풀스크린 맞춤형 전단지 디자인 제작 및 전단지 전용 위젯 장착비는 기본 위젯 외 <strong>'별도 견적 사항'</strong>으로 진행됩니다.
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>카카오톡 링크 클릭 시 앱 설치 없이 풀스크린 오픈</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>말풍선 터치 시 24시간 실시간 예약 및 문의 자동 연동</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>최종 견적 문의 시 맞춤 제작 견적 동시 산출</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>카카오톡 · 인스타그램 · 문자 배포 최적화</span>
              <span className="text-indigo-400 font-semibold">1:1 맞춤 디자인</span>
            </div>
          </div>

        </div>

        {/* Preparation Checklist Frame */}
        <div className="rounded-3xl bg-slate-900/90 border-2 border-slate-800 shadow-2xl overflow-hidden backdrop-blur-md">
          
          {/* Subheader Banner */}
          <div className="p-6 sm:p-8 bg-slate-950/90 border-b border-slate-800 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
                  <span className="w-2.5 h-6 bg-amber-400 rounded-full inline-block"></span>
                  {checklistTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {checklistDescription}
                </p>
              </div>

              {/* Resource Download link */}
              <a
                href={COMPANY_INFO.driveFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 hover:text-sky-300 text-xs font-bold border border-slate-700 transition-all shrink-0 self-start sm:self-auto shadow"
              >
                <FolderDown className="w-4 h-4 text-sky-400" />
                <span>공식 자료실 &amp; 서식 다운로드</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Desktop/Tablet Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-700 text-white font-black text-sm tracking-wide border-b border-blue-600">
                  <th className="py-4 px-6 w-36 text-center">분류</th>
                  <th className="py-4 px-6 w-60">필수 준비 항목</th>
                  <th className="py-4 px-6">상세 내용</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm">
                {checklistItems.map((item, idx) => (
                  <tr 
                    key={idx} 
                    className="hover:bg-slate-850/50 transition-colors bg-slate-900/40"
                  >
                    <td className="py-4 px-6 text-center font-bold text-slate-200">
                      <span className={`inline-block px-3 py-1 rounded-lg border text-xs font-bold ${item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'}`}>
                        {item.category}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3 font-extrabold text-white">
                        <div className="w-9 h-9 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-800 shrink-0">
                          {getIcon(item.iconName)}
                        </div>
                        <span className="text-base text-slate-100">{item.requiredItem}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-300 font-medium leading-relaxed">
                      {item.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="md:hidden divide-y divide-slate-800 p-4 space-y-4">
            {checklistItems.map((item, idx) => (
              <div key={idx} className="pt-4 first:pt-0 space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-md border text-xs font-black ${item.badgeColor}`}>
                    {item.category}
                  </span>
                </div>
                <div className="flex items-start gap-3 pt-1">
                  <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-800 shrink-0 mt-0.5">
                    {getIcon(item.iconName)}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-white">
                      {item.requiredItem}
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Notice & Call-to-action */}
          <div className="p-6 sm:p-8 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                {notice}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
              <button
                onClick={onScrollToContact}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <span>최종 견적 요청 및 무료 상담 신청</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
