import React, { useState, useEffect, useCallback } from "react";
import { LanguageProvider } from "./i18n/LanguageContext";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SummaryComparisonSection } from "./components/SummaryComparisonSection";
import { CapabilitiesAndPagesSection } from "./components/CapabilitiesAndPagesSection";
import { IndustriesSection } from "./components/IndustriesSection";
import { PricingSection } from "./components/PricingSection";
import { OnboardingSection } from "./components/OnboardingSection";
import { PartnerAndIpSection } from "./components/PartnerAndIpSection";
import { ConsultationForm } from "./components/ConsultationForm";
import { Footer } from "./components/Footer";
import { FixedQuickBar } from "./components/FixedQuickBar";
import { AiConsultantModal } from "./components/AiConsultantModal";
import { AdminLeadsModal } from "./components/AdminLeadsModal";
import { CopyrightModal } from "./components/CopyrightModal";
import { ImageLightboxModal } from "./components/ImageLightboxModal";
import { VisualAssetItem } from "./types";

function AppContent() {
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isCopyrightModalOpen, setIsCopyrightModalOpen] = useState(false);

  // Lightbox state for proposal sheets, flyer visuals, and 3-page manuals
  const [lightboxItems, setLightboxItems] = useState<VisualAssetItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Consultation form prefill state (language-independent stable IDs/indices)
  const [selectedPlanId, setSelectedPlanId] = useState<"basic" | "pro" | "premium" | "undecided">("pro");
  const [selectedContractMonths, setSelectedContractMonths] = useState<number>(12);
  const [selectedIndustryIdx, setSelectedIndustryIdx] = useState<number>(0);
  const [selectedInquiryType, setSelectedInquiryType] = useState<
    "adoption" | "trial" | "partner" | "design"
  >("trial");

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [leadCount, setLeadCount] = useState(0);

  const fetchLeadCount = useCallback(async () => {
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data.success) {
        setLeadCount(data.total || 0);
      }
    } catch {
      // silent
    }
  }, []);

  useEffect(() => {
    fetchLeadCount();
  }, [fetchLeadCount]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleSelectPlan = useCallback(
    (planId: "basic" | "pro" | "premium", contractMonths: number) => {
      setSelectedPlanId(planId);
      setSelectedContractMonths(contractMonths);
      setSelectedInquiryType("trial");
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleSelectIndustry = useCallback(
    (industryIdx: number) => {
      setSelectedIndustryIdx(industryIdx);
      setSelectedInquiryType("trial");
      scrollToContact();
    },
    [scrollToContact]
  );

  const handlePartnerInquiry = useCallback(() => {
    setSelectedInquiryType("partner");
    setSelectedIndustryIdx(6); // Association / Franchise / Partner
    scrollToContact();
  }, [scrollToContact]);

  const handleOpenLightbox = useCallback((items: VisualAssetItem[], startIndex: number) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Navbar onScrollToContact={scrollToContact} />

      <main className="flex-1">
        <HeroSection
          onScrollToContact={scrollToContact}
          onOpenLightbox={handleOpenLightbox}
        />

        <SummaryComparisonSection />

        <CapabilitiesAndPagesSection onOpenLightbox={handleOpenLightbox} />

        <IndustriesSection
          onSelectIndustryForContact={handleSelectIndustry}
          onOpenLightbox={handleOpenLightbox}
        />

        <PricingSection
          onSelectPlan={handleSelectPlan}
          onOpenLightbox={handleOpenLightbox}
        />

        <OnboardingSection onOpenLightbox={handleOpenLightbox} />

        <PartnerAndIpSection
          onPartnerInquiry={handlePartnerInquiry}
          onOpenCopyrightModal={() => setIsCopyrightModalOpen(true)}
        />

        <ConsultationForm
          initialPlanId={selectedPlanId}
          initialContractMonths={selectedContractMonths}
          initialIndustryIdx={selectedIndustryIdx}
          initialInquiryType={selectedInquiryType}
          onOpenAdmin={() => setIsAdminModalOpen(true)}
          onLeadSubmitted={fetchLeadCount}
          leadCount={leadCount}
        />
      </main>

      <Footer
        onOpenCopyrightModal={() => setIsCopyrightModalOpen(true)}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      <FixedQuickBar
        showBackToTop={showBackToTop}
        onScrollToTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        onOpenAiConsultant={() => setIsAiModalOpen(true)}
      />

      {/* Modals */}
      <AiConsultantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />

      <AdminLeadsModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLeadsUpdated={fetchLeadCount}
      />

      <CopyrightModal
        isOpen={isCopyrightModalOpen}
        onClose={() => setIsCopyrightModalOpen(false)}
      />

      <ImageLightboxModal
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
