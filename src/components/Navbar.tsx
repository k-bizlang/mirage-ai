import React, { useState, useRef, useEffect } from "react";
import { Globe, Menu, X, ChevronDown, Check } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";
import { MirageLogo } from "./MirageLogo";

interface NavbarProps {
  onScrollToContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onScrollToContact }) => {
  const { lang, langOption, setLang, t } = useLanguage();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { href: "#solution", label: t.navSolution },
    { href: "#three-pages", label: t.navPages },
    { href: "#industries", label: t.navIndustries },
    { href: "#pricing", label: t.navPricing },
    { href: "#partners", label: t.navPartner },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          <MirageLogo size="sm" />
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
            MIRAGE AI
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-blue-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language selector + 1 primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* 12-Language Switcher */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-expanded={langMenuOpen}
              aria-label={t.langMenuTitle}
            >
              <Globe className="w-4 h-4 text-blue-700" />
              <span>{langOption.shortCode}</span>
              <span className="hidden sm:inline text-slate-600 font-medium">
                {langOption.nativeName}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {langMenuOpen && (
              <div className="absolute end-0 mt-2 w-72 sm:w-80 bg-white rounded-xl border border-slate-200 shadow-xl p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-700">{t.langMenuTitle}</span>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {SUPPORTED_LANGUAGES.map((opt) => {
                    const active = opt.code === lang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          setLang(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-start text-xs transition-colors cursor-pointer ${
                          active
                            ? "bg-blue-50 text-blue-800 font-bold"
                            : "text-slate-700 hover:bg-slate-50 font-medium"
                        }`}
                      >
                        <span className="truncate">
                          <span className="font-mono-num text-[11px] text-slate-400 me-1.5">
                            {opt.shortCode}
                          </span>
                          {opt.nativeName}
                        </span>
                        {active && <Check className="w-3.5 h-3.5 text-blue-700 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                  {t.aiTranslateBadge}
                </div>
              </div>
            )}
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onScrollToContact}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {t.navFreeTrial}
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onScrollToContact();
            }}
            className="w-full mt-2 py-3 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold text-center cursor-pointer"
          >
            {t.navFreeTrial}
          </button>
        </div>
      )}
    </header>
  );
};
