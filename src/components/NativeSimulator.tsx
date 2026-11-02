import React, { useState, useRef, useEffect } from "react";
import { 
  Zap, 
  X, 
  Send, 
  ExternalLink, 
  RotateCcw, 
  MessageSquare, 
  CheckCircle2, 
  Building2, 
  BookOpen, 
  DollarSign, 
  Calendar,
  Sparkles,
  Phone
} from "lucide-react";
import { COMPANY_INFO } from "../data/content";

interface Message {
  id: string;
  sender: "bot" | "user";
  speaker?: string;
  text: string;
  timestamp: string;
  actionLinks?: { label: string; url: string; isExternal?: boolean }[];
}

export const NativeSimulator: React.FC = () => {
  const [isClosed, setIsClosed] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" });
  };

  const initialBotMessage: Message = {
    id: "init-1",
    sender: "bot",
    speaker: "MIRAGE AI 수석 컨설턴트",
    text: "안녕하십니까. [MIRAGE AI] 공식 수석 비즈니스 전략 컨설턴트입니다. 사내 문서 및 FAQ 실시간 연동, 카카오톡/CRM 자동화, 24시간 실시간 고객 세일즈 프로세스를 지원합니다. 원하시는 항목을 선택하시거나 질문을 입력해 주십시오.",
    timestamp: getCurrentTime(),
  };

  const [messages, setMessages] = useState<Message[]>([initialBotMessage]);

  const quickButtons = [
    {
      id: "quick-apply",
      label: "📋 공식 홈페이지 도입 신청 접수",
      userQuery: "공식 홈페이지 도입 신청 접수 방법 알려줘",
      botReply:
        "MIRAGE AI 도입 신청은 2가지 방식으로 즉시 진행하실 수 있습니다:\n\n1️⃣ 하단 '최종 견적 문의' 신청서에 업체명과 연락처를 남겨주시면 담당자가 1시간 내 맞춤 제안서를 발송합니다.\n2️⃣ 신기욱 대표(010-3856-9062) 직통 전화로 연락 주시면 귀사 웹사이트에 맞춘 위젯 연동 스크립트를 즉시 발급해 드립니다.",
      actionLinks: [
        { label: "하단 신청서로 이동", url: "#contact", isExternal: false },
        { label: "직통전화 010-3856-9062", url: COMPANY_INFO.telLink, isExternal: false },
      ],
    },
    {
      id: "quick-blog",
      label: "📝 네이버 공식 블로그 방문",
      userQuery: "네이버 공식 블로그 정보를 확인하고 싶어요",
      botReply:
        "네이버 공식 블로그에서 실제 업종별(병원, 학원, 펜션, 부동산, 음식점 등) AI 위젯 장착 사례와 영상, 한국저작권위원회 등록 상세 문서를 확인하실 수 있습니다.",
      actionLinks: [
        { label: "공식 블로그 바로가기", url: COMPANY_INFO.blogUrl, isExternal: true },
      ],
    },
    {
      id: "quick-pricing",
      label: "💰 도입 비용 및 요금 체계",
      userQuery: "도입 비용 및 요금 체계가 어떻게 되나요?",
      botReply:
        "MIRAGE AI는 거품 없는 합리적인 도입 비용을 보장합니다:\n\n• 초기 맞춤 구축·장착비: 100만 원 (코드 1줄 위젯 + 자사 맞춤 지식베이스 구축)\n• 월 유지관리비: 12만 원 (실시간 모니터링, 데이터 업데이트 무제한)\n• 의무 약정 기간: 전혀 없음 (언제든 자유롭게 해지 가능)\n\n※ 모바일 9:16 대화형 전단지는 고객사 요구사양에 따라 별도 맞춤 견적으로 제공됩니다.",
      actionLinks: [
        { label: "요금 체계 자세히 보기", url: "#pricing", isExternal: false },
      ],
    },
    {
      id: "quick-consult",
      label: "📅 1:1 맞춤 진단 & 실시간 예약",
      userQuery: "1:1 맞춤 진단 및 실시간 예약하고 싶습니다",
      botReply:
        "1:1 비즈니스 맞춤 진단을 신청해 주셔서 감사합니다. 귀사 홈페이지나 블로그 주소를 알려주시면, 즉시 적용 가능한 AI 데모를 맞춤 제작하여 15분 내 시연해 드립니다.\n\n전화(010-3856-9062) 또는 24시간 실시간 AI 상담 링크를 통해서도 즉시 1:1 대화가 가능합니다.",
      actionLinks: [
        { label: "24시 실시간 1:1 AI 연결", url: COMPANY_INFO.aiChat24hUrl, isExternal: true },
        { label: "대표 직통 전화 상담", url: COMPANY_INFO.telLink, isExternal: false },
      ],
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleQuickClick = (item: (typeof quickButtons)[0]) => {
    if (isTyping) return;

    const time = getCurrentTime();
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: item.userQuery,
      timestamp: time,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        speaker: "MIRAGE AI 수석 컨설턴트",
        text: item.botReply,
        timestamp: getCurrentTime(),
        actionLinks: item.actionLinks,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;

    const time = getCurrentTime();
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
      timestamp: time,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "";
      let links: Message["actionLinks"] = undefined;

      const q = trimmed.toLowerCase();
      if (q.includes("비용") || q.includes("가격") || q.includes("요금") || q.includes("얼마")) {
        replyText =
          "초기 장착 구축비 100만 원, 월 유지관리비 12만 원이며 약정기간이 전혀 없습니다! 수백만 원짜리 홈페이지 재제작 없이 기존 웹사이트나 블로그에 코드 한 줄로 즉시 장착됩니다.";
        links = [{ label: "요금 안내 확인", url: "#pricing", isExternal: false }];
      } else if (q.includes("접수") || q.includes("신청") || q.includes("도입") || q.includes("설치")) {
        replyText =
          "하단의 '최종 견적 문의' 신청서를 작성하시거나, 대표 직통(010-3856-9062)으로 연락 주시면 당일 위젯 코드 및 전단지 셋업을 원스톱 지원합니다.";
        links = [
          { label: "신청서 작성하기", url: "#contact", isExternal: false },
          { label: "대표 직통전화", url: COMPANY_INFO.telLink, isExternal: false },
        ];
      } else if (q.includes("블로그") || q.includes("영상") || q.includes("유튜브")) {
        replyText =
          "공식 네이버 블로그(blog.naver.com/mymirage1) 및 유튜브 영상 데모에서 실제 구동 모습과 세부 시연 영상을 바로 확인하실 수 있습니다.";
        links = [
          { label: "네이버 블로그 방문", url: COMPANY_INFO.blogUrl, isExternal: true },
          { label: "유튜브 시연 영상", url: COMPANY_INFO.demoVideoUrl, isExternal: true },
        ];
      } else if (q.includes("전화") || q.includes("연락") || q.includes("대표") || q.includes("상담")) {
        replyText =
          "지속가능경영연구원 신기욱 대표 직통 번호는 010-3856-9062 이며, 평일 및 주말 상관없이 직통전화 및 카톡 상담이 상시 가능합니다.";
        links = [{ label: "010-3856-9062 전화걸기", url: COMPANY_INFO.telLink, isExternal: false }];
      } else if (q.includes("전단지") || q.includes("모바일") || q.includes("flyer")) {
        replyText =
          "MIRAGE AI 모바일 대화형 전단지는 9:16 스마트폰 풀스크린 규격으로, 카카오톡/SNS로 전송 시 고객이 보는 즉시 말풍선 대화와 실시간 예약을 진행할 수 있습니다. 아래 버튼을 통해 실시간 체험 및 다운로드가 가능합니다.";
        links = [
          { label: "📱 모바일 대화형 전단지 체험 및 다운로드", url: COMPANY_INFO.flyerInteractiveUrl, isExternal: true },
        ];
      } else {
        replyText =
          `"${trimmed}"에 대해 문의해 주셔서 감사합니다. MIRAGE AI는 24시간 0.8초 무중단 응대로 귀사의 고객 문의를 놓치지 않고 예약과 매출로 전환합니다. 자세한 업종별 맞춤 상담은 대표 직통전화(010-3856-9062) 또는 24시 실시간 대화창을 이용해 주십시오.`;
        links = [
          { label: "24시 AI 상담 바로가기", url: COMPANY_INFO.aiChat24hUrl, isExternal: true },
          { label: "대표 직통전화 연결", url: COMPANY_INFO.telLink, isExternal: false },
        ];
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        speaker: "MIRAGE AI 수석 컨설턴트",
        text: replyText,
        timestamp: getCurrentTime(),
        actionLinks: links,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  const handleResetChat = () => {
    setIsClosed(false);
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: "bot",
        speaker: "MIRAGE AI 수석 컨설턴트",
        text: "안녕하십니까. [MIRAGE AI] 공식 수석 비즈니스 전략 컨설턴트입니다. 사내 문서 및 FAQ 실시간 연동, 카카오톡/CRM 자동화, 24시간 실시간 고객 세일즈 프로세스를 지원합니다. 원하시는 항목을 선택하시거나 질문을 입력해 주십시오.",
        timestamp: getCurrentTime(),
      },
    ]);
  };

  return (
    <div className="relative w-full max-w-[420px] mx-auto">
      {/* Smartphone Outer Shell */}
      <div className="relative rounded-[40px] bg-slate-950 p-2.5 sm:p-3 shadow-2xl shadow-blue-950/60 border-4 border-slate-700/80 ring-1 ring-blue-500/30">
        
        {/* Smartphone Top Speaker / Camera Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-full flex items-center justify-center gap-2 z-30 shadow-inner">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-800"></div>
          <div className="w-8 h-1.5 rounded-full bg-slate-800/80"></div>
        </div>

        {/* Screen Container */}
        <div className="relative w-full h-[620px] sm:h-[650px] bg-slate-900 rounded-[32px] overflow-hidden flex flex-col pt-6 border border-slate-800/80">
          
          {/* Header Bar */}
          <div className="shrink-0 bg-slate-950/95 border-b border-slate-800/80 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
                <Zap className="w-4 h-4 fill-white" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-black text-white tracking-tight">
                    MIRAGE AI 비즈니스 전략 엔진
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <span className="text-[10px] text-blue-300 font-medium">
                  24시간 무중단 실시간 가동 중
                </span>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsClosed(true)}
              className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              title="상담 닫기"
              aria-label="상담 닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conditional View: Chat or Closed State */}
          {isClosed ? (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-slate-950/80">
              <div className="w-16 h-16 rounded-full bg-blue-900/30 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-4 animate-pulse">
                <MessageSquare className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">상담이 종료되었습니다</h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[260px] mb-6">
                우측 하단 말풍선 버튼을 누르시거나 아래 버튼을 클릭하면 실시간 AI 상담을 다시 시작할 수 있습니다.
              </p>
              <button
                onClick={handleResetChat}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-black shadow-lg shadow-blue-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>대화 다시 열기 ⚡</span>
              </button>
            </div>
          ) : (
            <>
              {/* Top Announcement Card */}
              <div className="shrink-0 bg-blue-950/40 border-b border-blue-900/40 px-3.5 py-2.5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-300 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>💡 공식 포털 및 심층 상담 안내</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <a
                    href={COMPANY_INFO.officialWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 py-1 px-1.5 rounded-md bg-slate-800/90 hover:bg-slate-700 text-white text-[10px] font-bold border border-slate-700 transition-colors text-center truncate"
                    title="공식 홈페이지 새 창으로 열기"
                  >
                    <span>공식 홈페이지</span>
                    <ExternalLink className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                  </a>
                  <a
                    href={COMPANY_INFO.blogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 py-1 px-1.5 rounded-md bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-200 text-[10px] font-bold border border-emerald-800/80 transition-colors text-center truncate"
                    title="네이버 공식 블로그 방문"
                  >
                    <span>네이버 블로그</span>
                    <ExternalLink className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                  </a>
                  <a
                    href={COMPANY_INFO.aiChat24hUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 py-1 px-1.5 rounded-md bg-blue-900/80 hover:bg-blue-800 text-sky-200 text-[10px] font-bold border border-blue-700/80 transition-colors text-center truncate"
                    title="24시 실시간 대화창 (젬스 연동)"
                  >
                    <span>젬스 심층상담</span>
                    <ExternalLink className="w-2.5 h-2.5 text-sky-400 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Chat Thread Messages */}
              <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3.5 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent text-left">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    {/* Bot Speaker Label */}
                    {msg.sender === "bot" && (
                      <div className="flex items-center gap-1.5 mb-1 pl-1">
                        <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-white text-[9px] font-black">
                          ⚡
                        </div>
                        <span className="text-[11px] font-bold text-slate-300">
                          {msg.speaker || "MIRAGE AI 수석 컨설턴트"}
                        </span>
                        <span className="text-[9px] text-slate-500 font-mono">
                          {msg.timestamp}
                        </span>
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line shadow-xs ${
                        msg.sender === "user"
                          ? "bg-blue-600 text-white rounded-br-xs font-medium"
                          : "bg-slate-800/95 text-slate-100 rounded-bl-xs border border-slate-700/80"
                      }`}
                    >
                      {msg.text}

                      {/* Action Links if available */}
                      {msg.actionLinks && msg.actionLinks.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-slate-700/80 flex flex-wrap gap-1.5">
                          {msg.actionLinks.map((link, idx) => (
                            <a
                              key={idx}
                              href={link.url}
                              target={link.isExternal ? "_blank" : undefined}
                              rel={link.isExternal ? "noopener noreferrer" : undefined}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-950 text-blue-200 hover:text-white hover:bg-blue-900 border border-blue-700/70 text-[10px] font-bold transition-colors"
                            >
                              <span>{link.label}</span>
                              {link.isExternal && (
                                <ExternalLink className="w-2.5 h-2.5 text-blue-300" />
                              )}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* User timestamp */}
                    {msg.sender === "user" && (
                      <span className="text-[9px] text-slate-500 font-mono mt-0.5 pr-1">
                        {msg.timestamp}
                      </span>
                    )}
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex flex-col items-start">
                    <div className="flex items-center gap-1.5 mb-1 pl-1">
                      <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-white text-[9px] font-black">
                        ⚡
                      </div>
                      <span className="text-[11px] font-bold text-slate-300">
                        MIRAGE AI 수석 컨설턴트
                      </span>
                    </div>
                    <div className="bg-slate-800/95 border border-slate-700/80 rounded-2xl rounded-bl-xs px-3.5 py-2.5 flex items-center gap-1.5">
                      <span className="text-[11px] text-slate-400 font-medium">
                        답변을 작성 중입니다
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></span>
                      </span>
                    </div>
                  </div>
                )}

                {/* 4 Quick Action Buttons (shown above input or after initial messages) */}
                <div className="pt-1 pb-1">
                  <div className="text-[10px] font-bold text-slate-400 mb-1.5 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-blue-400" />
                    <span>추천 빠른 선택</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {quickButtons.map((btn) => (
                      <button
                        key={btn.id}
                        onClick={() => handleQuickClick(btn)}
                        disabled={isTyping}
                        className="w-full text-left px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 active:bg-blue-900/50 border border-slate-700 hover:border-blue-500/50 text-slate-200 text-xs font-semibold transition-all flex items-center justify-between group cursor-pointer disabled:opacity-50"
                      >
                        <span className="group-hover:text-blue-300 transition-colors">
                          {btn.label}
                        </span>
                        <span className="text-slate-500 group-hover:text-blue-400 text-xs">
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div ref={messagesEndRef} />
              </div>

              {/* Bottom Input Area */}
              <form
                onSubmit={handleSendMessage}
                className="shrink-0 p-2.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="궁금하신 내용(접수 방법, 비용, 영상 등) 입력..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500 transition-colors"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="px-3.5 py-2 rounded-xl bg-black hover:bg-slate-900 disabled:opacity-40 disabled:hover:bg-black text-white text-xs font-bold border border-slate-700 shadow-md flex items-center justify-center gap-1 transition-all cursor-pointer"
                  title="전송"
                >
                  <span>전송</span>
                  <Send className="w-3 h-3 text-blue-400" />
                </button>
              </form>
            </>
          )}

          {/* Smartphone Bottom Home Bar */}
          <div className="shrink-0 h-4 bg-slate-950 flex items-center justify-center">
            <div className="w-24 h-1 bg-slate-700 rounded-full"></div>
          </div>

        </div>
      </div>
    </div>
  );
};
