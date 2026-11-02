import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { DashboardShowcase } from "./components/DashboardShowcase";
import { CopyrightCertificateSection } from "./components/CopyrightCertificateSection";
import { ValuePillars } from "./components/ValuePillars";
import { FeaturesSection } from "./components/FeaturesSection";
import { CasesSection } from "./components/CasesSection";
import { PricingSection } from "./components/PricingSection";
import { AdoptionGuideSection } from "./components/AdoptionGuideSection";
import { StepsSection } from "./components/StepsSection";
import { OfficialAgentBanner } from "./components/OfficialAgentBanner";
import { ConsultationForm } from "./components/ConsultationForm";
import { AiConsultantModal } from "./components/AiConsultantModal";
import { AdminLeadsModal } from "./components/AdminLeadsModal";
import { Footer } from "./components/Footer";
import { FixedQuickBar } from "./components/FixedQuickBar";
import { Bot, Phone, Sparkles, MessageSquare, ArrowUp, ClipboardList, ExternalLink, Zap } from "lucide-react";
import { COMPANY_INFO } from "./data/content";

export default function App() {
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("MIRAGE AI 기본형 (설치비 100만원 / 월 12만원)");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [leadCounts, setLeadCounts] = useState<{ total: number; newCount: number }>({
    total: 0,
    newCount: 0,
  });

  const fetchLeadCounts = async () => {
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data.success) {
        setLeadCounts({
          total: data.total || 0,
          newCount: data.newCount || 0,
        });
      }
    } catch (err) {
      console.error("Failed to fetch lead counts:", err);
    }
  };

  useEffect(() => {
    fetchLeadCounts();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = (planName?: string) => {
    if (planName) {
      setSelectedPlan(planName);
    }
    const elem = document.getElementById("contact");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Top sticky navigation */}
      <Navbar
        onOpenConsultant={() => setIsConsultantOpen(true)}
        onScrollToContact={scrollToContact}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        leadCount={leadCounts.total}
        newLeadCount={leadCounts.newCount}
      />

      {/* Main landing sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onScrollToContact={() => scrollToContact()}
        />

        {/* Live Metrics Dashboard Section (Matching Main Image) */}
        <DashboardShowcase
          onOpenConsultant={() => setIsConsultantOpen(true)}
          onScrollToContact={() => scrollToContact()}
        />

        {/* Official Copyright Certificate Section (Matching Image-1) */}
        <CopyrightCertificateSection
          onScrollToContact={() => scrollToContact()}
          onOpenConsultant={() => setIsConsultantOpen(true)}
        />

        {/* 4 Value Pillars Bar & Company Intro */}
        <ValuePillars />

        {/* Section 2: 상담 AI 핵심 기능 및 산업별 효율성 (Matching Image-2) */}
        <FeaturesSection
          onOpenConsultant={() => setIsConsultantOpen(true)}
          onScrollToContact={() => scrollToContact()}
        />

        {/* Section 3: 서비스 제공 절차 및 연동 채널 (Matching Image-3) */}
        <StepsSection onScrollToContact={() => scrollToContact()} />

        {/* Section 4: 합리적인 도입 플랜 (상세 이용 요금표) */}
        <PricingSection onSelectPlan={(plan) => scrollToContact(plan)} />

        {/* Section: MIRAGE AI 도입을 위한 안내 (구축 준비 체크리스트) */}
        <AdoptionGuideSection onScrollToContact={() => scrollToContact()} />

        {/* Section: 업종별 실제 적용사례 */}
        <CasesSection
          onOpenConsultant={() => setIsConsultantOpen(true)}
          onScrollToContact={() => scrollToContact()}
        />

        {/* Dedicated Google Sites Official Agent Section */}
        <OfficialAgentBanner onOpenConsultant={() => setIsConsultantOpen(true)} />

        {/* Consultation Form Section */}
        <ConsultationForm
          initialPlan={selectedPlan}
          onOpenAdmin={() => setIsAdminModalOpen(true)}
          onLeadSubmitted={fetchLeadCounts}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenConsultant={() => setIsConsultantOpen(true)}
        onScrollToContact={() => scrollToContact()}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      {/* Interactive AI Consultant Modal / Drawer */}
      <AiConsultantModal
        isOpen={isConsultantOpen}
        onClose={() => setIsConsultantOpen(false)}
      />

      {/* Admin Consultation Leads Manager Modal */}
      <AdminLeadsModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLeadsUpdated={fetchLeadCounts}
      />

      {/* Single Unified Floating Action Button (Bottom Right) */}
      <div className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-3 pointer-events-auto">
        
        {/* Back to top button (only shown when scrolled) */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white shadow-lg border border-slate-700 flex items-center justify-center transition-all hover:-translate-y-1 cursor-pointer"
            title="맨 위로"
            aria-label="맨 위로"
          >
            <ArrowUp className="w-4 h-4 text-blue-400" />
          </button>
        )}

        {/* Single Unified 24h AI Consultation Floating Button */}
        <a
          id="unified-floating-ai-btn"
          href={COMPANY_INFO.aiChat24hUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center gap-3 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 hover:from-blue-900 hover:to-indigo-900 text-white shadow-2xl shadow-blue-950/70 border-2 border-blue-500/60 transition-all hover:scale-105 active:scale-95"
          title="24시 AI 상담 실시간 1:1 대화 연결 (새 창에서 열림)"
        >
          {/* Live Pulsing Indicator Badge */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-slate-950"></span>
          </span>

          {/* Lightning Icon Avatar */}
          <div className="w-9 h-9 rounded-full bg-blue-600 group-hover:bg-blue-500 text-white flex items-center justify-center shadow-md transition-colors shrink-0">
            <Zap className="w-5 h-5 fill-white text-white animate-pulse" />
          </div>

          {/* Button Text */}
          <div className="text-left pr-1">
            <div className="text-xs sm:text-sm font-black tracking-tight leading-none flex items-center gap-1.5 text-white">
              <span>⚡ 24시 AI 상담</span>
              <ExternalLink className="w-3.5 h-3.5 text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="text-[11px] text-blue-300 font-medium leading-tight mt-1">
              실시간 1:1 대화 연결
            </div>
          </div>
        </a>
      </div>

    </div>
  );
}
