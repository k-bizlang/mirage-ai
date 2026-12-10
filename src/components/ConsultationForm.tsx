import React, { useState, useEffect } from "react";
import { Phone, Mail, Send, CheckCircle2, ClipboardList, ExternalLink } from "lucide-react";
import { COMPANY_INFO } from "../data/content";
import { useLanguage } from "../i18n/LanguageContext";

interface ConsultationFormProps {
  initialPlanId?: "basic" | "pro" | "premium" | "undecided";
  initialContractMonths?: number;
  initialIndustryIdx?: number;
  initialInquiryType?: "adoption" | "trial" | "partner" | "design";
  onOpenAdmin?: () => void;
  onLeadSubmitted?: () => void;
  leadCount?: number;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  initialPlanId = "pro",
  initialContractMonths = 12,
  initialIndustryIdx = 0,
  initialInquiryType = "trial",
  onOpenAdmin,
  onLeadSubmitted,
  leadCount = 0,
}) => {
  const { t, formatKRW } = useLanguage();

  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [industryIdx, setIndustryIdx] = useState<number>(initialIndustryIdx);
  const [planId, setPlanId] = useState<"basic" | "pro" | "premium" | "undecided">(initialPlanId);
  const [contractMonths, setContractMonths] = useState<number>(initialContractMonths);
  const [inquiryType, setInquiryType] = useState<"adoption" | "trial" | "partner" | "design">(
    initialInquiryType
  );
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setPlanId(initialPlanId);
    setContractMonths(initialContractMonths);
    setIndustryIdx(initialIndustryIdx);
    setInquiryType(initialInquiryType);
  }, [initialPlanId, initialContractMonths, initialIndustryIdx, initialInquiryType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const cleanedPhone = phone.replace(/[^0-9]/g, "");
    if (cleanedPhone.length < 9) {
      setErrorMessage(t.formPhoneError);
      return;
    }

    const selectedPlanObj = t.plans.find((p) => p.id === planId);
    const planLabel = selectedPlanObj
      ? `${selectedPlanObj.name} (${formatKRW(selectedPlanObj.monthlyFee)}${t.perMonthUnit})`
      : t.formPlanUndecided;

    const selectedTierObj =
      t.discountTiers.find((d) => d.months === contractMonths) || t.discountTiers[0];
    const contractLabel =
      selectedTierObj.discountRate > 0
        ? `${selectedTierObj.label} (${selectedTierObj.discountRate}${t.discountOffSuffix})`
        : selectedTierObj.label;

    const industryLabel = t.formIndustryOptions[industryIdx] || t.formIndustryOptions[0];

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          contactName,
          phone,
          industry: industryLabel,
          plan: planLabel,
          contractTerm: contractLabel,
          inquiryType,
          message,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitted(true);
        if (onLeadSubmitted) onLeadSubmitted();
      } else {
        setErrorMessage(data.error || t.formPhoneError);
      }
    } catch {
      setErrorMessage(t.formPhoneError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#0B1221] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-bold text-sky-400">{t.contactEyebrow}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug">
                {t.contactTitle}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">{t.contactDesc}</p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={COMPANY_INFO.telLink}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">
                    {t.directCallLabel} · {t.organization}
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold font-mono-num text-white">
                    {COMPANY_INFO.phone}
                  </div>
                </div>
              </a>

              <a
                href={COMPANY_INFO.mailLink}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">{t.emailLabel}</div>
                  <div className="text-base sm:text-lg font-bold text-white break-all">
                    {COMPANY_INFO.email}
                  </div>
                </div>
              </a>
            </div>

            {/* Quick Live Links */}
            <div className="pt-4 border-t border-slate-800 space-y-2.5 text-sm">
              <div className="text-xs font-bold text-slate-400">{t.quickLinksTitle}</div>
              <div className="flex flex-col gap-2">
                <a
                  href={COMPANY_INFO.flyerDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors"
                >
                  <span>{t.heroCtaFlyerDemo}</span>
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                </a>
                <a
                  href={COMPANY_INFO.adminDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors"
                >
                  <span>{t.heroCtaAdminDemo}</span>
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                </a>
                <a
                  href={COMPANY_INFO.partnerPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors"
                >
                  <span>{t.partnerPortalBtn}</span>
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-950">
                  {t.formSuccessTitle}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                  {t.formSuccessDesc} ({phone})
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setCompanyName("");
                      setContactName("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors cursor-pointer"
                  >
                    {t.formNewBtn}
                  </button>
                  <a
                    href={COMPANY_INFO.telLink}
                    className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold transition-colors"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-950">{t.formTitle}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">{t.formSubtitle}</p>
                  </div>
                  {onOpenAdmin && (
                    <button
                      type="button"
                      onClick={onOpenAdmin}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <ClipboardList className="w-3.5 h-3.5 text-blue-700" />
                      <span>
                        {t.navAdminLeads} ({leadCount})
                      </span>
                    </button>
                  )}
                </div>

                {errorMessage && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold">
                    {errorMessage}
                  </div>
                )}

                {/* Inquiry Type Segmented Buttons */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">
                    {t.formInquiryType}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {t.formInquiryTypes.map((type) => {
                      const active = inquiryType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setInquiryType(type.id)}
                          className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                            active
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      {t.formCompany}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.formCompanyPlaceholder}
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      {t.formName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.formNamePlaceholder}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      {t.formPhone}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="010-0000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent font-mono-num"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      {t.formIndustry}
                    </label>
                    <select
                      value={industryIdx}
                      onChange={(e) => setIndustryIdx(Number(e.target.value))}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      {t.formIndustryOptions.map((ind, idx) => (
                        <option key={idx} value={idx}>
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      {t.formPlan}
                    </label>
                    <select
                      value={planId}
                      onChange={(e) =>
                        setPlanId(e.target.value as "basic" | "pro" | "premium" | "undecided")
                      }
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      {t.plans.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatKRW(p.monthlyFee)}
                          {t.perMonthUnit})
                        </option>
                      ))}
                      <option value="undecided">{t.formPlanUndecided}</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      {t.formContract}
                    </label>
                    <select
                      value={contractMonths}
                      onChange={(e) => setContractMonths(Number(e.target.value))}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      {t.discountTiers.map((d) => (
                        <option key={d.months} value={d.months}>
                          {d.label}
                          {d.discountRate > 0 ? ` (${d.discountRate}${t.discountOffSuffix})` : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">
                    {t.formMessage}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={t.formMessagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? t.formSubmitting : t.formSubmit}</span>
                </button>

                <p className="text-xs text-slate-500 text-center">
                  {t.heroTrustPrinciple}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
