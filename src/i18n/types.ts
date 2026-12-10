export interface LocaleBundle {
  // Navigation
  navSolution: string;
  navPages: string;
  navIndustries: string;
  navPricing: string;
  navPartner: string;
  navFreeTrial: string;
  navAdminLeads: string;
  langMenuTitle: string;
  aiTranslateBadge: string;

  // Company / Fixed labels
  organization: string;
  productName: string;
  phoneLabel: string;
  operatingHours: string;

  // Hero
  heroKicker: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  heroCtaTrial: string;
  heroCtaFlyerDemo: string;
  heroCtaAdminDemo: string;
  heroTrustPatent: string;
  heroTrustCopyright: string;
  heroTrustPrinciple: string;
  heroCard1Label: string;
  heroCard2Label: string;
  heroStats: { label: string; value: string }[];

  // Section 01: Summary & AS-IS / TO-BE
  summaryEyebrow: string;
  summaryTitle: string;
  summaryDesc: string;
  summaryPillars: { num: string; title: string; desc: string }[];
  compareTitle: string;
  compareCategory: string;
  compareAsIs: string;
  compareToBe: string;
  asIsToBeRows: { topic: string; asIs: string; toBe: string }[];

  // Section 02: 6 Capabilities
  capEyebrow: string;
  capTitle: string;
  capDesc: string;
  capabilities6: { num: string; title: string; desc: string }[];

  // Section 03: 3-Page Architecture & Manuals
  pagesEyebrow: string;
  pagesTitle: string;
  pagesDesc: string;
  openLiveDemo: string;
  clickToZoom: string;
  pagesMeta: {
    flyer: { label: string; summary: string; urlLabel: string; bullets: string[]; steps: { title: string; caption: string }[] };
    admin: { label: string; summary: string; urlLabel: string; bullets: string[]; steps: { title: string; caption: string }[] };
    partner: { label: string; summary: string; urlLabel: string; bullets: string[]; steps: { title: string; caption: string }[] };
  };

  // Section 04: Industries
  indEyebrow: string;
  indTitle: string;
  indDesc: string;
  indPainLabel: string;
  indSolutionLabel: string;
  indSampleCustomer: string;
  indSampleAi: string;
  indPosterLabel: string;
  industries: {
    id: string;
    name: string;
    headline: string;
    painPoint: string;
    solution: string;
    sampleQ: string;
    sampleA: string;
    recommendedPlan: string;
  }[];

  // Section 05: Pricing & Long-Term Discount
  pricingEyebrow: string;
  pricingTitle: string;
  pricingDesc: string;
  vatNotice: string;
  vatExcludedShort: string;
  perMonthUnit: string;
  currencyUnit: string;
  monthsUnit: string;
  setupFeeLabel: string;
  discountedSetupPrefix: string;
  monthlyFeeLabel: string;
  recommendedBadge: string;
  selectPlanBtn: string;
  specAiQuota: string;
  specReservation: string;
  specCapacity: string;
  specExternal: string;
  discountTitle: string;
  discountDesc: string;
  discountSimLabel: string;
  discountRateLabel: string;
  discountColTerm: string;
  discountColRate: string;
  discountColBasic: string;
  discountColPro: string;
  discountColPremium: string;
  discountStandardText: string;
  discountOffSuffix: string;
  plans: {
    id: "basic" | "pro" | "premium";
    name: string;
    target: string;
    setupFee: number;
    setupFeeNote?: string;
    monthlyFee: number;
    monthlyAiQuota: string;
    reservationText: string;
    capacityText: string;
    externalWidget: string;
    isRecommended?: boolean;
    highlights: string[];
  }[];
  discountTiers: {
    months: number;
    label: string;
    discountRate: number;
    badge?: string;
    basicSetup: number;
    proSetup: number;
    premiumSetup: number;
  }[];
  addonsTitle: string;
  externalAddons: {
    category: string;
    items: { name: string; price: string; note: string }[];
  }[];
  proposalGalleryTitle: string;
  proposalGalleryDesc: string;
  proposalSheets: { stepLabel: string; title: string; caption: string }[];

  // Section 06: Onboarding Checklist & 5-Step Process
  prepEyebrow: string;
  prepTitle: string;
  prepDesc: string;
  prepImageCaption: string;
  checklist6: { num: string; title: string; desc: string }[];
  processTitle: string;
  processDesc: string;
  process5: { step: string; title: string; desc: string }[];

  // Section 07: Partners & IP
  partnerEyebrow: string;
  partnerTitle: string;
  partnerDesc: string;
  partnerPortalBtn: string;
  partnerInquiryBtn: string;
  partnerRoles: { role: string; badge: string; desc: string; points: string[] }[];
  ipSectionTitle: string;
  ipSectionDesc: string;
  ipPatentBoxLabel: string;
  ipCopyrightBoxLabel: string;
  viewCertificateBtn: string;

  // Section 08: Contact Form
  contactEyebrow: string;
  contactTitle: string;
  contactDesc: string;
  quickLinksTitle: string;
  formTitle: string;
  formSubtitle: string;
  formInquiryType: string;
  formInquiryTypes: { id: "trial" | "adoption" | "partner" | "design"; label: string }[];
  formCompany: string;
  formCompanyPlaceholder: string;
  formName: string;
  formNamePlaceholder: string;
  formPhone: string;
  formPhoneError: string;
  formIndustry: string;
  formIndustryOptions: string[];
  formPlan: string;
  formPlanUndecided: string;
  formContract: string;
  formMessage: string;
  formMessagePlaceholder: string;
  formSubmit: string;
  formSubmitting: string;
  formSuccessTitle: string;
  formSuccessDesc: string;
  formNewBtn: string;
  directCallLabel: string;
  emailLabel: string;

  // Footer & Floating & AI Modal
  footerPagesHeading: string;
  footerLinkFlyer: string;
  footerLinkAdmin: string;
  footerLinkPartner: string;
  footerRights: string;
  floatingAiBtn: string;
  aiModalWelcome: string;
  aiModalPlaceholder: string;
  aiModalTyping: string;
  aiQuickQuestions: string[];
  certModalTitle: string;
  certDownloadBtn: string;
  certNewTabBtn: string;
}
