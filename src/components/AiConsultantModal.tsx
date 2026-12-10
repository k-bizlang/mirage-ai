import React, { useState, useRef, useEffect } from "react";
import { X, Send, ExternalLink, Loader2 } from "lucide-react";
import { COMPANY_INFO } from "../data/content";
import { ChatMessage } from "../types";
import { useLanguage } from "../i18n/LanguageContext";
import { MirageLogo } from "./MirageLogo";

interface AiConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiConsultantModal: React.FC<AiConsultantModalProps> = ({ isOpen, onClose }) => {
  const { lang, langOption, t } = useLanguage();

  const buildWelcomeMessage = (): ChatMessage => ({
    id: `welcome-${lang}`,
    sender: "ai",
    text: t.aiModalWelcome,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    links: [
      { title: t.footerLinkFlyer, url: COMPANY_INFO.flyerDemoUrl },
      { title: t.footerLinkAdmin, url: COMPANY_INFO.adminDemoUrl },
    ],
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => [buildWelcomeMessage()]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync welcome greeting when language changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length <= 1) {
        return [buildWelcomeMessage()];
      }
      return [buildWelcomeMessage(), ...prev.slice(1)];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSend = async (customQuery?: string) => {
    const query = (customQuery ?? inputText).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          lang,
          history: messages.slice(-4),
        }),
      });
      const data = await res.json();
      const lower = query.toLowerCase();

      let links: { title: string; url: string }[] | undefined;
      if (/파트너|제휴|협력|partner|партн|socio|partenaire|شريك|パートナー|合作|đối tác|mitra|түнш|hamkor/.test(lower)) {
        links = [{ title: t.footerLinkPartner, url: COMPANY_INFO.partnerPortalUrl }];
      } else if (/체험|데모|관리자|trial|demo|admin|тест|prueba|essai|تجربة|体験|试用|miễn phí|gratis|үнэгүй|sinov/.test(lower)) {
        links = [
          { title: t.footerLinkFlyer, url: COMPANY_INFO.flyerDemoUrl },
          { title: t.footerLinkAdmin, url: COMPANY_INFO.adminDemoUrl },
        ];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: "ai",
          text: data.reply || `${COMPANY_INFO.phone} / ${COMPANY_INFO.email}`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          links,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: "ai",
          text: `${t.directCallLabel}: ${COMPANY_INFO.phone} · ${t.emailLabel}: ${COMPANY_INFO.email}`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.floatingAiBtn}
    >
      <div
        className="w-full sm:max-w-lg h-[88vh] sm:h-[640px] bg-white sm:rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#0B1221] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <MirageLogo size="sm" className="border-slate-700" />
            <div className="min-w-0">
              <div className="text-sm font-extrabold truncate">
                {t.productName} · {t.floatingAiBtn}
              </div>
              <div className="text-xs text-slate-400">
                {langOption.nativeName} · {COMPANY_INFO.phone}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-slate-50 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.sender === "user"
                    ? "bg-blue-700 text-white"
                    : "bg-white text-slate-800 border border-slate-200"
                }`}
              >
                {msg.text}
                {msg.links && msg.links.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-200 space-y-1.5">
                    {msg.links.map((lnk, idx) => (
                      <a
                        key={idx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 hover:bg-blue-50 text-blue-700 text-xs font-bold border border-slate-200 transition-colors"
                      >
                        <span className="truncate">{lnk.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-[11px] text-slate-400 mt-1 px-1 font-mono-num">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-700" />
              <span>{t.aiModalTyping}</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompts */}
        <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex gap-2 overflow-x-auto shrink-0">
          {t.aiQuickQuestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(q)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t.aiModalPlaceholder}
            className="flex-1 text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading || !inputText.trim()}
            className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold transition-colors disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
