import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "2mb" }));

interface ConsultationLead {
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
  status: "new" | "contacting" | "completed" | "hold";
  adminMemo?: string;
}

const LEADS_FILE = path.join(process.cwd(), "leads.json");

function loadLeads(): ConsultationLead[] {
  try {
    if (fs.existsSync(LEADS_FILE)) {
      const data = fs.readFileSync(LEADS_FILE, "utf-8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Error reading leads file:", err);
  }

  const initialLeads: ConsultationLead[] = [
    {
      id: "lead-sample-1",
      companyName: "연세미라지 치과의원",
      contactName: "최원장",
      phone: "010-2585-7349",
      industry: "병·의원 (메디컬)",
      plan: "고급형 (주력 추천 · 월 99,000원)",
      contractTerm: "12개월 약정 (구축비 15% 할인)",
      inquiryType: "trial",
      message: "야간 진료 문의 24시간 자동 응대와 구글 캘린더 실시간 예약 연동 10일 무료체험 신청합니다.",
      createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
      status: "new",
      adminMemo: "무료체험 링크 발송 예정",
    },
    {
      id: "lead-sample-2",
      companyName: "에듀플러스 수학학원",
      contactName: "박원장",
      phone: "010-9876-5432",
      industry: "학원·교육기관",
      plan: "고급형 (주력 추천 · 월 99,000원)",
      contractTerm: "24개월 약정 (구축비 50% 할인)",
      inquiryType: "adoption",
      message: "수강료 및 레벨테스트 예약 자동화와 블로그 AI 상담창 추가 연동 문의드립니다.",
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      status: "contacting",
      adminMemo: "1차 유선 상담 완료, 9:16 전단지 시안 안내",
    },
  ];
  saveLeads(initialLeads);
  return initialLeads;
}

function saveLeads(leadsData: ConsultationLead[]) {
  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leadsData, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving leads file:", err);
  }
}

let leads: ConsultationLead[] = loadLeads();

// Lazy initialization of Gemini Client
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    geminiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return geminiClient;
}

const LANG_NAMES: Record<string, string> = {
  ko: "Korean",
  en: "English",
  vi: "Vietnamese",
  id: "Indonesian",
  mn: "Mongolian",
  uz: "Uzbek",
  ru: "Russian",
  ar: "Arabic",
  zh: "Simplified Chinese",
  ja: "Japanese",
  es: "Spanish",
  fr: "French",
};

// In-memory translation cache: `${targetLang}::${text}` -> translated string
const translationCache = new Map<string, string>();

const SMART_FLYER_SYSTEM_INSTRUCTION = `
당신은 지속가능경영연구원 MIRAGE AI의 공식 솔루션 '커넥트 스마트 전단지 AI (Connect Smart Flyer AI)' 수석 도입 컨설턴트입니다.

[고정 공식 정보]
- 개발·운영: 지속가능경영연구원 (AI 사업 명칭: MIRAGE AI)
- 핵심 제품명: 커넥트 스마트 전단지 AI (Connect Smart Flyer AI)
- 대표 연락처 (카톡 및 직통전화): 010-2585-7349
- 공식 이메일: mymirage100@gmail.com
- 지식재산권: 특허출원 제10-2026-0217244호 · 저작권 등록 제C-2026-017543호
- 운영 원칙: 1업체코드 = 1전단지 독립 운영 체계 / 모든 요금 부가세(VAT) 별도
- 체험 링크:
  * 고객용 전단지 데모: https://mirage-ai-widget-bir.pages.dev/flyer.html?shop=MIRAGE_HQ
  * 관리자 대시보드 미리보기(조회전용): https://mirage-ai-widget-bir.pages.dev/admin.html?shop=MIRAGE_HQ&mode=readonly
  * 파트너·협력업체 포털: https://mirage-ai-widget-bir.pages.dev/partner.html

[3단계 요금제 (VAT 별도)]
1) 기본형 (소형·카페): 구축비 정가 350,000원 / 월 관리비 59,000원 / AI 무료 응대 월 2,000건 / 예약·캘린더 연동 미제공 / Q&A 30 · 상품 20 · 사진 5 / 모바일 전단지 전용
2) 고급형 (주력 추천): 구축비 정가 650,000원(초기 50건 세팅 포함) / 월 관리비 99,000원 / AI 무료 응대 월 5,000건 / 실시간 예약·구글 캘린더·시트·메일 동시 연동 / Q&A 100 · 상품 100 · 사진 20 / 외부 채널(홈페이지·블로그) 각 +월 4만 원
3) 프리미엄형 (법인·수출): 구축비 정가 1,000,000원(월 2회 수정 대행 포함) / 월 관리비 190,000원 / AI 무료 응대 월 10,000건 이상 / 실시간 예약·캘린더 연동 / DB 무제한 · 자료 다운로드 최대 20개 · 사진 50장 / 외부 채널 각 +월 4만 원

[장기 약정 구축비 최대 50% 할인 (VAT 별도, 월 관리비 정액)]
- 1개월(일반): 0% (35만 / 65만 / 100만)
- 6개월 약정: 5% 할인 (332,500원 / 617,500원 / 950,000원)
- 12개월 약정: 15% 할인 (297,500원 / 552,500원 / 850,000원)
- 18개월 약정: 30% 할인 (245,000원 / 455,000원 / 700,000원)
- 24개월 약정: 50% 반값 할인 (175,000원 / 325,000원 / 500,000원)

[외부 채널 장착 및 선택 지원 (VAT 별도)]
- 홈페이지 AI 상담창 연동: +월 4만 원 / 블로그 AI 상담창 연동: +월 4만 원
- 직접 장착(링크 전달·간편 설치): 0원 / 본사 설치 대행 의뢰 시 1회 5만 원
- 선택 편의 지원: 기존 자료 AI 일괄 등록 3만 원 / 모바일 9:16 규격 변환 제작 5만 원
- 혜택: 계약 전 최대 10일 무료체험 제공, 접수 후 24~48시간 이내 신속 오픈

[응대 지침]
- 요청된 언어(targetLang)로 자연스럽고 정중하게 답변하세요.
- 간결하고 구조화된 핵심 정보로 답변하며, 무료체험 또는 직통 문의(010-2585-7349)를 자연스럽게 안내하세요.
`;

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", product: "Connect Smart Flyer AI", timestamp: new Date().toISOString() });
});

// Leads CRUD
app.get("/api/leads", (_req, res) => {
  return res.json({
    success: true,
    total: leads.length,
    newCount: leads.filter((l) => l.status === "new").length,
    leads,
  });
});

app.post("/api/leads", (req, res) => {
  const { companyName, contactName, phone, industry, plan, contractTerm, inquiryType, message } = req.body;

  if (!contactName || !phone) {
    return res.status(400).json({ error: "성함과 연락처는 필수 입력 항목입니다." });
  }

  const newLead: ConsultationLead = {
    id: `lead-${Date.now()}`,
    companyName: companyName || "미입력 사업장",
    contactName,
    phone,
    industry: industry || "기타 업종",
    plan: plan || "고급형 (주력 추천 · 월 99,000원)",
    contractTerm: contractTerm || "미정 (상담 후 결정)",
    inquiryType: inquiryType || "trial",
    message: message || "",
    createdAt: new Date().toISOString(),
    status: "new",
  };

  leads.unshift(newLead);
  saveLeads(leads);

  return res.json({
    success: true,
    lead: newLead,
    message: "최대 10일 무료체험 및 도입 상담 신청이 정상 접수되었습니다. 담당자가 신속히 연락드리겠습니다.",
  });
});

app.patch("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  const { status, adminMemo } = req.body;

  const leadIndex = leads.findIndex((l) => l.id === id);
  if (leadIndex === -1) {
    return res.status(404).json({ error: "해당 신청 내역을 찾을 수 없습니다." });
  }

  if (status) leads[leadIndex].status = status;
  if (adminMemo !== undefined) leads[leadIndex].adminMemo = adminMemo;

  saveLeads(leads);
  return res.json({ success: true, lead: leads[leadIndex] });
});

app.delete("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  const initialLength = leads.length;
  leads = leads.filter((l) => l.id !== id);

  if (leads.length === initialLength) {
    return res.status(404).json({ error: "해당 신청 내역을 찾을 수 없습니다." });
  }

  saveLeads(leads);
  return res.json({ success: true, message: "신청 내역이 삭제되었습니다." });
});

// AI Auto-Translator endpoint (Gemini 4 Hydrogen with caching)
app.post("/api/translate", async (req, res) => {
  const { texts, targetLang } = req.body as { texts?: string[]; targetLang?: string };

  if (!Array.isArray(texts) || texts.length === 0 || !targetLang) {
    return res.status(400).json({ error: "texts array and targetLang are required." });
  }

  const languageName = LANG_NAMES[targetLang];
  if (!languageName) {
    return res.status(400).json({ error: `Unsupported language: ${targetLang}` });
  }

  if (targetLang === "ko") {
    return res.json({ translations: texts, provider: "source" });
  }

  // Check cache first
  const results: string[] = new Array(texts.length);
  const uncachedIndices: number[] = [];
  const uncachedTexts: string[] = [];

  texts.forEach((txt, i) => {
    const key = `${targetLang}::${txt}`;
    const cached = translationCache.get(key);
    if (cached) {
      results[i] = cached;
    } else {
      uncachedIndices.push(i);
      uncachedTexts.push(txt);
    }
  });

  if (uncachedTexts.length === 0) {
    return res.json({ translations: results, provider: "cache" });
  }

  const ai = getGeminiClient();
  if (!ai) {
    return res.json({
      translations: texts,
      provider: "fallback",
    });
  }

  try {
    const prompt = `Translate each Korean B2B SaaS marketing/product string in the following JSON array into natural, professional ${languageName}.
Preserve brand names ("MIRAGE AI", "Connect Smart Flyer AI"), numbers, currency figures, patent/copyright numbers (10-2026-0217244, C-2026-017543), phone numbers (010-2585-7349), and URLs exactly.
Return a JSON array of translated strings in the exact same order and length.

Input:
${JSON.stringify(uncachedTexts)}`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? "[]").trim());
    if (Array.isArray(parsed) && parsed.length === uncachedTexts.length) {
      uncachedIndices.forEach((origIdx, j) => {
        const translated = String(parsed[j] ?? uncachedTexts[j]);
        results[origIdx] = translated;
        translationCache.set(`${targetLang}::${uncachedTexts[j]}`, translated);
      });
      return res.json({ translations: results, provider: "gemini" });
    }

    return res.json({
      translations: texts,
      provider: "fallback",
    });
  } catch (err: any) {
    console.warn("AI translation unavailable, returning source fallback:", err?.message || err);
    return res.json({
      translations: texts,
      provider: "fallback",
    });
  }
});

// Interactive AI Chat endpoint
app.post("/api/chat", async (req, res) => {
  const { message, history, lang = "ko" } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Message is required." });
  }

  const ai = getGeminiClient();
  const targetLangName = LANG_NAMES[lang] || "Korean";

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          ...(history || []).map((h: { sender: string; text: string }) => ({
            role: h.sender === "user" ? "user" : "model",
            parts: [{ text: h.text }],
          })),
          { role: "user", parts: [{ text: message }] },
        ],
        config: {
          systemInstruction: `${SMART_FLYER_SYSTEM_INSTRUCTION}\n\n[응답 언어]\n반드시 ${targetLangName} 언어로 답변하세요.`,
        },
      });

      const replyText = response.text;
      if (replyText) {
        return res.json({ reply: replyText });
      }
    } catch (err: any) {
      console.warn("Gemini API call failed, falling back to structured FAQ engine:", err?.message);
    }
  }

  // Structured fallback FAQ engine (supports Korean & international fallback)
  const trimmed = message.trim().toLowerCase();
  const isKo = lang === "ko";

  const isPriceQuery =
    /비용|가격|요금|할인|price|plan|cost|discount|50%|tarif|precio|gia|harga|料金|费用|가격표|الباقات|خصم|үнэ/.test(trimmed);
  const isPartnerQuery =
    /파트너|제휴|협력|partner|design|партн|socio|partenaire|شريك|شراكة|パートナー|合作|đối tác|mitra|түнш|hamkor/.test(trimmed);
  const isDemoQuery =
    /체험|데모|관리자|무료|trial|demo|admin|free|10|тест|prueba|essai|تجربة|体験|试用|miễn phí|gratis|үнэгүй|sinov/.test(trimmed);
  const isContactQuery =
    /연락|전화|카톡|문의|contact|phone|call|email|телефон|teléfono|téléphone|هاتف|連絡|联系/.test(trimmed);

  if (!isKo) {
    if (isPriceQuery) {
      return res.json({
        reply: `Connect Smart Flyer AI offers 3 transparent plans (all prices excl. VAT, 1 shopCode = 1 flyer):
• Basic: Setup ₩350,000 / ₩59,000 per month (2,000 AI replies/mo)
• Pro (Recommended): Setup ₩650,000 / ₩99,000 per month (5,000 AI replies/mo + Live Google Calendar Booking)
• Premium: Setup ₩1,000,000 / ₩190,000 per month (10,000+ AI replies/mo + Unlimited DB + 20 PDFs)

Long-term contract discounts cut setup fees up to 50% (24-mo: ₩175k / ₩325k / ₩500k). Website/Blog AI chat widgets are +₩40,000/mo per channel. Start with up to 10 days free trial!`,
      });
    }
    if (isPartnerQuery) {
      return res.json({
        reply: `MIRAGE AI partners with Sales Partners, Design Studios (9:16 flyers), and Business Associations.
Access the read-only Partner Portal (https://mirage-ai-widget-bir.pages.dev/partner.html) for the payout simulator and instant merchant onboarding.
Direct inquiry: 010-2585-7349 / mymirage100@gmail.com`,
      });
    }
    if (isDemoQuery) {
      return res.json({
        reply: `You can try our live Connect Smart Flyer AI pages right now:
• Customer Smart Flyer Demo: https://mirage-ai-widget-bir.pages.dev/flyer.html?shop=MIRAGE_HQ
• Merchant Admin Preview (Read-Only): https://mirage-ai-widget-bir.pages.dev/admin.html?shop=MIRAGE_HQ&mode=readonly
Request up to 10 days free trial with your own business info via the form on this page or call 010-2585-7349.`,
      });
    }
    if (isContactQuery) {
      return res.json({
        reply: `MIRAGE AI Official Contact (Institute for Sustainable Management Research):
• Product: Connect Smart Flyer AI
• Direct Phone / KakaoTalk: 010-2585-7349
• Official Email: mymirage100@gmail.com
• Patent Pending 10-2026-0217244 · Copyright C-2026-017543`,
      });
    }
    return res.json({
      reply: `Connect Smart Flyer AI unifies 24/7 multilingual AI consultation, real-time Google Calendar booking, 9 one-click channel buttons, and 1-minute self-editing in a single QR/link.
Ask about our 3 plans, up to 50% setup discount, 10-day free trial, or partner program — or contact us directly at 010-2585-7349 / mymirage100@gmail.com.`,
    });
  }

  if (isPriceQuery) {
    return res.json({
      reply: `커넥트 스마트 전단지 AI는 매장 규모에 맞춘 3단계 플랜(VAT 별도)으로 운영됩니다.
• 기본형(소형·카페): 구축비 35만 원 / 월 59,000원 (월 2,000건)
• 고급형(주력 추천): 구축비 65만 원 / 월 99,000원 (월 5,000건 · 실시간 예약·구글 캘린더 연동)
• 프리미엄형(법인·수출): 구축비 100만 원 / 월 190,000원 (월 10,000건+ · DB 무제한)

장기 약정 시 구축비 최대 50% 반값 할인(24개월 기준 기본 17.5만 / 고급 32.5만 / 프리미엄 50만 원)이 적용되며, 계약 전 최대 10일 무료체험이 가능합니다.`,
    });
  }

  if (isPartnerQuery) {
    return res.json({
      reply: `MIRAGE AI는 영업 파트너, 디자인 협력업체, 협회·상가 공동 협력을 운영하고 있습니다.
파트너 전용 포털(https://mirage-ai-widget-bir.pages.dev/partner.html)에서 정산 시뮬레이터, 영업 준수 수칙, 현장 가맹 개설 요청을 원스톱으로 진행하실 수 있습니다.
제휴 직통 문의: 010-2585-7349 (지속가능경영연구원)`,
    });
  }

  if (isDemoQuery) {
    return res.json({
      reply: `실제 운영 중인 커넥트 스마트 전단지 AI 3대 페이지를 지금 바로 체험해 보실 수 있습니다.
• 고객용 스마트 전단지 데모: https://mirage-ai-widget-bir.pages.dev/flyer.html?shop=MIRAGE_HQ
• 가맹점 관리자 대시보드(조회전용): https://mirage-ai-widget-bir.pages.dev/admin.html?shop=MIRAGE_HQ&mode=readonly
계약 전 최대 10일 무료체험을 통해 우리 매장 전용 전단지를 먼저 확인해 보세요.`,
    });
  }

  if (isContactQuery) {
    return res.json({
      reply: `지속가능경영연구원 MIRAGE AI 공식 상담 창구입니다.
• 제품명: 커넥트 스마트 전단지 AI
• 직통전화 및 카톡: 010-2585-7349
• 공식 이메일: mymirage100@gmail.com
• 특허출원 제10-2026-0217244호 · 저작권 등록 제C-2026-017543호`,
    });
  }

  return res.json({
    reply: `커넥트 스마트 전단지 AI는 QR·단일 링크 하나로 24시간 AI 자동 상담, 실시간 구글 캘린더 예약, 원클릭 채널 연결, 사장님 직접 실시간 수정을 제공하는 솔루션입니다.
요금제·장기 약정 최대 50% 할인·무료체험(최대 10일)·파트너 제휴 등 궁금하신 항목을 말씀해 주시거나 010-2585-7349로 직통 문의해 주세요.`,
  });
});

async function startServer() {
  const publicPath = path.join(process.cwd(), "public");
  app.use(express.static(publicPath));

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Connect Smart Flyer AI server running on http://localhost:${PORT}`);
  });
}

startServer();
