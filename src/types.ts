export type SupportedLang =
  | "ko"
  | "en"
  | "vi"
  | "id"
  | "mn"
  | "uz"
  | "ru"
  | "ar"
  | "zh"
  | "ja"
  | "es"
  | "fr";

export interface LanguageOption {
  code: SupportedLang;
  nativeName: string;
  koreanName: string;
  shortCode: string;
  dir: "ltr" | "rtl";
}

export interface SmartFlyerPlan {
  id: "basic" | "pro" | "premium";
  name: string;
  target: string;
  setupFee: number;
  setupFeeNote?: string;
  monthlyFee: number;
  monthlyAiQuota: string;
  reservationSync: boolean;
  reservationText: string;
  qaLimit: string;
  productLimit: string;
  photoLimit: string;
  docLimit: string;
  pages: string;
  externalWidget: string;
  isRecommended?: boolean;
  highlights: string[];
}

export interface DiscountTier {
  months: number;
  label: string;
  discountRate: number;
  badge?: string;
  basicSetup: number;
  proSetup: number;
  premiumSetup: number;
}

export interface VisualAssetItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: "flyer" | "proposal" | "guide-flyer" | "guide-admin" | "guide-partner";
  stepLabel?: string;
}

export interface ConsultationFormData {
  companyName: string;
  contactName: string;
  phone: string;
  industry: string;
  plan: string;
  contractTerm?: string;
  inquiryType?: "adoption" | "trial" | "partner" | "design";
  message: string;
}

export type LeadStatus = "new" | "contacting" | "completed" | "hold";

export interface ConsultationLead {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  industry: string;
  plan: string;
  contractTerm?: string;
  inquiryType?: string;
  message?: string;
  createdAt: string;
  status: LeadStatus;
  adminMemo?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  links?: { title: string; url: string }[];
}
