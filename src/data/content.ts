import { DiscountTier, LanguageOption, SmartFlyerPlan, VisualAssetItem } from "../types";

export const COMPANY_INFO = {
  organization: "지속가능경영연구원",
  brandName: "MIRAGE AI",
  productNameKo: "커넥트 스마트 전단지 AI",
  productNameEn: "Connect Smart Flyer AI",
  representative: "신기욱",
  phone: "010-2585-7349",
  phoneLabel: "카톡 및 직통전화",
  telLink: "tel:01025857349",
  email: "mymirage100@gmail.com",
  mailLink: "mailto:mymirage100@gmail.com",
  patentNo: "특허출원 제10-2026-0217244호",
  patentCode: "10-2026-0217244",
  copyrightNo: "저작권 등록 제C-2026-017543호",
  copyrightCode: "C-2026-017543",
  principleNotice: "1업체코드 = 1전단지 독립 운영 체계 · 모든 요금 부가세(VAT) 별도",
  // 공식 3대 페이지 체험 링크
  flyerDemoUrl: "https://mirage-ai-widget-bir.pages.dev/flyer.html?shop=MIRAGE_HQ",
  adminDemoUrl: "https://mirage-ai-widget-bir.pages.dev/admin.html?shop=MIRAGE_HQ&mode=readonly",
  partnerPortalUrl: "https://mirage-ai-widget-bir.pages.dev/partner.html",
  operatingHours: "평일 09:00 – 18:00 (AI 자동 상담: 365일 24시간 무중단)",
};

export const ASSET_PATHS = {
  logo: "/assets/aistudio/mirage_ai_log_2ce68abc.jpg",
  flyer1: "/assets/aistudio/flyer_1_b72d12d6.png",
  flyer2: "/assets/aistudio/flyer_2_1ee77541.png",
  proposal1Pricing: "/assets/aistudio/1.____03fbfa35.webp",
  proposal2Discount: "/assets/aistudio/2.____________d42100dc.webp",
  proposal3Why: "/assets/aistudio/3.______________AI____582af0a4.webp",
  proposal4Proposal: "/assets/aistudio/4._______86ae54a6.webp",
  proposal5Checklist: "/assets/aistudio/5.______________7d8d5cc7.webp",
  guideFlyer1: "/assets/aistudio/guide_flyer_1_86529906.webp",
  guideFlyer2: "/assets/aistudio/guide_flyer_2_6bf3675b.webp",
  guideFlyer3: "/assets/aistudio/guide_flyer_3_c4a4c617.webp",
  guideFlyer4: "/assets/aistudio/guide_flyer_4_a16dce7a.webp",
  guideAdmin1: "/assets/aistudio/guide_admin_1_6cdd83c1.webp",
  guideAdmin2: "/assets/aistudio/guide_admin_2_23ded974.webp",
  guideAdmin3: "/assets/aistudio/guide_admin_3_eccb0329.webp",
  guideAdmin4: "/assets/aistudio/guide_admin_4_f0ee84b0.webp",
  guidePartner1: "/assets/aistudio/guide_partner_1_82d1dc76.webp",
  guidePartner2: "/assets/aistudio/guide_partner_2_cfcbc7a5.webp",
  guidePartner3: "/assets/aistudio/guide_partner_3_07f416c5.webp",
  guidePartner4: "/assets/aistudio/guide_partner_4_fef01d23.webp",
} as const;

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "ko", nativeName: "한국어", koreanName: "한국어 (기준)", shortCode: "KO", dir: "ltr" },
  { code: "en", nativeName: "English", koreanName: "영어", shortCode: "EN", dir: "ltr" },
  { code: "vi", nativeName: "Tiếng Việt", koreanName: "베트남어", shortCode: "VI", dir: "ltr" },
  { code: "id", nativeName: "Bahasa Indonesia", koreanName: "인도네시아어", shortCode: "ID", dir: "ltr" },
  { code: "mn", nativeName: "Монгол", koreanName: "몽골어", shortCode: "MN", dir: "ltr" },
  { code: "uz", nativeName: "O‘zbekcha", koreanName: "우즈베키스탄어", shortCode: "UZ", dir: "ltr" },
  { code: "ru", nativeName: "Русский", koreanName: "러시아어", shortCode: "RU", dir: "ltr" },
  { code: "ar", nativeName: "العربية", koreanName: "아랍어", shortCode: "AR", dir: "rtl" },
  { code: "zh", nativeName: "中文", koreanName: "중국어", shortCode: "ZH", dir: "ltr" },
  { code: "ja", nativeName: "日本語", koreanName: "일본어", shortCode: "JA", dir: "ltr" },
  { code: "es", nativeName: "Español", koreanName: "스페인어", shortCode: "ES", dir: "ltr" },
  { code: "fr", nativeName: "Français", koreanName: "프랑스어", shortCode: "FR", dir: "ltr" },
];

export const PROPOSAL_GALLERY: VisualAssetItem[] = [
  {
    id: "prop-1",
    src: ASSET_PATHS.proposal1Pricing,
    title: "한눈에 보는 요금제 안내",
    caption: "기본형·고급형(주력)·프리미엄형 비교 및 외부 상담창 장착 옵션 (VAT 별도)",
    category: "proposal",
    stepLabel: "01. 요금제 요약",
  },
  {
    id: "prop-2",
    src: ASSET_PATHS.proposal2Discount,
    title: "장기 약정 구축비 최대 50% 할인",
    caption: "6개월 5% · 12개월 15% · 18개월 30% · 24개월 50% 반값 할인 안내",
    category: "proposal",
    stepLabel: "02. 장기 약정 할인",
  },
  {
    id: "prop-3",
    src: ASSET_PATHS.proposal3Why,
    title: "왜 커넥트 스마트 전단지 AI인가?",
    caption: "24시간 무중단 응대, 캘린더·시트 자동화, 멀티 위젯 장착, 원클릭 9종 버튼",
    category: "proposal",
    stepLabel: "03. 핵심 경쟁력",
  },
  {
    id: "prop-4",
    src: ASSET_PATHS.proposal4Proposal,
    title: "커넥트 스마트 전단지 AI 고객 제안서",
    caption: "도입 핵심 가치, 추천 플랜, 상담창 장착 옵션, 최대 10일 무료체험 요약",
    category: "proposal",
    stepLabel: "04. 고객 제안서",
  },
  {
    id: "prop-5",
    src: ASSET_PATHS.proposal5Checklist,
    title: "도입 전 고객님 준비사항 6가지",
    caption: "매장 기본정보, 외부 링크, 전단지·사진·9:16 가격표, Q&A, 신규 Gmail, 외부 장착",
    category: "proposal",
    stepLabel: "05. 준비 체크리스트",
  },
];

export const GUIDE_GALLERY = {
  flyer: [
    {
      id: "gf-1",
      src: ASSET_PATHS.guideFlyer1,
      title: "링크·QR 접속 후 전단지 한눈에 보기",
      caption: "별도 앱 설치 없이 스마트폰 링크·QR 클릭만으로 9:16 전단지 탐색 및 하단 AI 상담창 실행",
      category: "guide-flyer" as const,
      stepLabel: "STEP 01",
    },
    {
      id: "gf-2",
      src: ASSET_PATHS.guideFlyer2,
      title: "24시간 AI 실장에게 질문하고 자료·사진 받기",
      caption: "추천 퀵버튼 터치 또는 질문 입력 시 가격표·매장사진·PDF 자료 즉시 자동 안내 및 다국어 자동 응대",
      category: "guide-flyer" as const,
      stepLabel: "STEP 02",
    },
    {
      id: "gf-3",
      src: ASSET_PATHS.guideFlyer3,
      title: "터치 한 번으로 실시간 예약·채널 바로 이동",
      caption: "날짜·시간 입력 시 구글 캘린더·예약 시트 자동 등록 및 홈페이지·블로그·지도·인스타·동영상 원터치 이동",
      category: "guide-flyer" as const,
      stepLabel: "STEP 03",
    },
    {
      id: "gf-4",
      src: ASSET_PATHS.guideFlyer4,
      title: "카톡·문자 링크 공유로 언제든 재방문 상담",
      caption: "종이 전단지처럼 버려지지 않고 스마트폰에 계속 남아 최신 공지·가격표·예약을 언제든 확인",
      category: "guide-flyer" as const,
      stepLabel: "STEP 04",
    },
  ],
  admin: [
    {
      id: "ga-1",
      src: ASSET_PATHS.guideAdmin1,
      title: "업체 코드와 PIN으로 사장님 대시보드 접속",
      caption: "발급받은 업체 코드(shopCode)와 사장님 전용 PIN으로 모바일·PC 어디서나 즉시 관리 접속",
      category: "guide-admin" as const,
      stepLabel: "STEP 01",
    },
    {
      id: "ga-2",
      src: ASSET_PATHS.guideAdmin2,
      title: "매장 정보·가격표·영상·Q&A 직접 입력 및 저장",
      caption: "공지·영업시간·메뉴·가격표(1~5장)·유튜브 링크·FAQ 수정 후 저장 즉시 전단지와 AI 답변에 실시간 반영",
      category: "guide-admin" as const,
      stepLabel: "STEP 02",
    },
    {
      id: "ga-3",
      src: ASSET_PATHS.guideAdmin3,
      title: "파일 선택 한 번으로 R2 자동 저장 및 AI 연결",
      caption: "PDF·문서 자료(docs/)와 상품·약도 사진(flyer/)을 업로드하면 복잡한 설정 없이 시트와 채팅창에 자동 연동",
      category: "guide-admin" as const,
      stepLabel: "STEP 03",
    },
    {
      id: "ga-4",
      src: ASSET_PATHS.guideAdmin4,
      title: "방문·상담·예약 현황 확인 및 전단지 즉시 검증",
      caption: "월간 AI 응대 한도, 전단지 열람, 접속 지역별 유입 순위, 실시간 예약 접수 내역을 한눈에 관리",
      category: "guide-admin" as const,
      stepLabel: "STEP 04",
    },
  ],
  partner: [
    {
      id: "gp-1",
      src: ASSET_PATHS.guidePartner1,
      title: "파트너 코드와 개별 PIN으로 영업 포털 접속",
      caption: "부여받은 파트너 코드 및 시연용 조회전용 모드(PIN 0000)로 본사 데이터 수정 위험 없이 현장 시연",
      category: "guide-partner" as const,
      stepLabel: "STEP 01",
    },
    {
      id: "gp-2",
      src: ASSET_PATHS.guidePartner2,
      title: "업종별 최적 플랜·선납 할인·최대 10일 무료체험 제안",
      caption: "현장에서 고객 매장 규모에 맞춰 기본·고급·프리미엄 플랜과 장기 약정 할인, 무료체험 조건 즉시 산출",
      category: "guide-partner" as const,
      stepLabel: "STEP 02",
    },
    {
      id: "gp-3",
      src: ASSET_PATHS.guidePartner3,
      title: "고객 매장 정보와 준비사항 입력 후 개설 신청 완료",
      caption: "현장 미팅 자리에서 고객 정보와 디자인 구획 메모 입력 후 원클릭 접수 시 본사 시트·메일 자동 등록",
      category: "guide-partner" as const,
      stepLabel: "STEP 03",
    },
    {
      id: "gp-4",
      src: ASSET_PATHS.guidePartner4,
      title: "플랜·계약기간·수주 건수로 예상 수익 즉시 계산",
      caption: "구축 지급액과 약정 기간 누적 순수익(VAT 별도)을 투명한 정산 시뮬레이터로 실시간 확인",
      category: "guide-partner" as const,
      stepLabel: "STEP 04",
    },
  ],
};

export const PROPOSAL_SUMMARY_PILLARS = [
  {
    num: "01",
    title: "단일 링크·QR 통합 전달",
    desc: "매장 소개, 가격표, 지도, 블로그, 인스타그램, 유튜브, PDF 자료 다운로드까지 9:16 모바일 전단지 링크 하나에 집약합니다.",
  },
  {
    num: "02",
    title: "24시간 무인 AI 상담·예약",
    desc: "야간·주말·바쁜 피크타임에도 0.05초 내장 즉답 엔진과 AI가 답변하고 구글 캘린더·예약 시트·알림 메일까지 동시 접수합니다.",
  },
  {
    num: "03",
    title: "사장님 직접 1분 실시간 수정",
    desc: "종이 전단지 재인쇄나 개발자 의뢰 없이 전용 관리자 화면에서 공지·메뉴·가격표·사진을 수정하면 즉시 전단지와 AI에 반영됩니다.",
  },
];

export const AS_IS_TO_BE_ROWS = [
  {
    topic: "고객 응대 및 예약",
    asIs: "야간·주말·업무 중 전화 부재로 상담 이탈 발생, 예약 일정 수기 기록 누락",
    toBe: "0.05초 즉답 엔진 + 24시간 AI 자동 상담, 구글 캘린더·예약 시트·메일 동시 자동 등록",
  },
  {
    topic: "홍보 채널 분산",
    asIs: "홈페이지, 블로그, 지도, 인스타, 가격표 링크를 매번 따로 복사해 전송하는 피로",
    toBe: "QR·단일 링크 하나로 9종 스마트 하단 버튼과 자료 다운로드 원클릭 통합 연결",
  },
  {
    topic: "정보 수정 및 인쇄비",
    asIs: "가격·이벤트 변경 시 종이 전단지 폐기·재인쇄 비용 및 외주 수정 대기 시간 발생",
    toBe: "관리자 대시보드에서 스마트폰·PC로 1분 내 직접 수정 후 전단지·AI 답변 실시간 반영",
  },
  {
    topic: "외국인·글로벌 응대",
    asIs: "외국인 방문객·해외 바이어 문의 시 언어 장벽으로 상담 포기 및 기회 손실",
    toBe: "다국어 질문 자동 감지 및 12개 언어 이상 실시간 자동 전환·상담 완벽 지원",
  },
];

export const CORE_CAPABILITIES_6 = [
  {
    num: "01",
    title: "맞춤형 미리보기 · 최대 10일 무료체험",
    desc: "계약 전 우리 매장 정보와 디자인이 적용된 실제 전단지 화면, AI 자동응대, 예약 알림 흐름을 최대 10일간 먼저 검증할 수 있습니다.",
  },
  {
    num: "02",
    title: "0원 내장 즉답 엔진 (0.05초 초고속)",
    desc: "자주 묻는 핵심 질문(Q&A)과 상품·가격표는 내장 매칭 엔진으로 0.05초 만에 무료 즉답 처리해 월간 AI 한도 여유를 극대화합니다.",
  },
  {
    num: "03",
    title: "듀얼 페이지 분리 아키텍처",
    desc: "고객 열람·상담용 전단지(flyer.html)와 사장님 실시간 관리 대시보드(admin.html)를 분리해 보안성과 현장 운영 편의성을 동시에 확보합니다.",
  },
  {
    num: "04",
    title: "다국어 자동 감지 및 실시간 전환",
    desc: "한국어 기준 영어·베트남어·인도네시아어·몽골어·우즈베키스탄어·러시아어·아랍어·중국어·일본어·스페인어 등 글로벌 고객 언어에 맞춰 자동 응대합니다.",
  },
  {
    num: "05",
    title: "구글 캘린더·예약 시트·메일 동시 연동",
    desc: "고객이 날짜와 시간을 입력해 예약하면 사장님 구글 캘린더 일정 등록, 전용 예약 시트 누적, Gmail 실시간 알림 발송이 한 번에 완료됩니다.",
  },
  {
    num: "06",
    title: "월간 한도 도달 시에도 매장 기본 안내 유지",
    desc: "트래픽 급증으로 월간 AI 한도에 도달하더라도 9:16 전단지 열람, 원클릭 채널 버튼, 매장 기본 정보 및 연락처 안내는 중단 없이 계속 유지됩니다.",
  },
];

export const INDUSTRY_USE_CASES = [
  {
    id: "retail",
    name: "소상공인 · 식당 · 카페",
    headline: "피크타임 전화 부담 없이 메뉴·주차·단체예약을 자동 처리",
    painPoint: "점심·저녁 바쁜 시간마다 반복되는 주차, 브레이크타임, 단체석, 메뉴 가격 문의",
    solution: "QR 테이블·네이버 플레이스·카톡 공유 링크로 9:16 메뉴판과 24시간 AI 상담, 단체 예약 접수까지 자동화",
    sampleQ: "주말 저녁 12명 단체 룸 예약과 매장 주차가 가능한가요?",
    sampleA: "네, 12인 전용 룸 예약이 가능하며 건물 지하 2시간 무료 주차를 지원합니다. 아래 [실시간 예약]에서 날짜와 시간을 입력하시면 구글 캘린더로 즉시 확정 안내드립니다.",
    recommendedPlan: "기본형 / 고급형 추천",
  },
  {
    id: "academy",
    name: "학원 · 교육기관",
    headline: "커리큘럼·수강료 안내부터 레벨테스트 방문 예약까지 원스톱",
    painPoint: "수업 중 학부모 상담 전화 누락, 학년별 시간표·수강료 반복 설명 피로",
    solution: "학년·과목별 커리큘럼 이미지와 PDF 브로셔 자동 전달, 무료 레벨테스트 일정 구글 캘린더 실시간 연동",
    sampleQ: "중2 수학 심화반 수강료와 레벨테스트 예약 방법 알려주세요.",
    sampleA: "중2 심화반은 주 3회 수업으로 구성되며 상세 수강료표 이미지를 함께 띄워드립니다. 희망하시는 레벨테스트 날짜를 예약 버튼에 남겨주시면 원장님 1:1 상담을 잡아드립니다.",
    recommendedPlan: "고급형 (주력) 추천",
  },
  {
    id: "medical",
    name: "병·의원 (메디컬)",
    headline: "야간·주말 진료 문의와 비급여 시술·검진 예약을 24시간 응대",
    painPoint: "야간·휴일 진료시간, 주차, 시술 전후 주의사항, 외국인 환자 문의 대응 한계",
    solution: "진료과목·의료진·오시는 길·비급여 안내 및 다국어 자동 응대, 내원 예약 구글 캘린더 실시간 동기화",
    sampleQ: "토요일 오후에도 진료하나요? 임플란트 상담 예약하고 싶습니다.",
    sampleA: "토요일은 오전 9시~오후 2시까지 점심시간 없이 진료합니다. 임플란트 정밀 상담은 예약제로 운영되며, 지금 실시간 예약으로 희망 시간을 접수하실 수 있습니다.",
    recommendedPlan: "고급형 / 프리미엄형 추천",
  },
  {
    id: "professional",
    name: "변호사 · 법무사 · 회계사 · 컨설팅",
    headline: "기초 절차·준비서류 안내와 고가치 수임 미팅 사전 예약 자동화",
    painPoint: "외근·재판·기장 업무 중 초기 상담 누락 및 단순 절차 반복 질의",
    solution: "분야별 수임 안내서(PDF R2 다운로드), 기초 체크리스트 자동 안내 및 1:1 유료/무료 대면 상담 일정 확보",
    sampleQ: "법인 설립 세무 기장 비용과 첫 미팅 시 준비 서류가 궁금합니다.",
    sampleA: "법인 규모별 기장료 안내표와 설립 체크리스트(PDF)를 바로 확인하실 수 있습니다. 대표자님 일정에 맞춰 1:1 사전 진단 미팅을 예약해 드릴까요?",
    recommendedPlan: "고급형 / 프리미엄형 추천",
  },
  {
    id: "enterprise",
    name: "내수 · 수출 · 무역 기업",
    headline: "다국어 바이어 24시간 응대 및 제품 카탈로그·TDS 즉시 전송",
    painPoint: "시차로 인한 해외 바이어 응대 지연, 다국어 브로셔·견적 요청 관리 어려움",
    solution: "12개 언어 이상 자동 응대 + R2 문서 저장소(최대 20종 카탈로그·인증서) 즉시 다운로드 + 홈페이지·블로그 멀티 위젯 장착",
    sampleQ: "Do you provide English technical specifications and MOQ for export?",
    sampleA: "Yes. You can download our English product brochure and TDS directly below. Please submit your target volume via the reservation form for a tailored export quotation.",
    recommendedPlan: "프리미엄형 (법인·수출) 추천",
  },
];

export const SMART_FLYER_PLANS: SmartFlyerPlan[] = [
  {
    id: "basic",
    name: "기본형",
    target: "소형 매장 · 카페 · 1인 사업장",
    setupFee: 350000,
    monthlyFee: 59000,
    monthlyAiQuota: "월 2,000건",
    reservationSync: false,
    reservationText: "미제공 (단순 안내·링크 연결)",
    qaLimit: "Q&A 30개",
    productLimit: "상품 20개",
    photoLimit: "사진 5장",
    docLimit: "기본 링크 연결",
    pages: "모바일 1페이지",
    externalWidget: "모바일 전단지 전용 (외부 위젯 미제공)",
    highlights: [
      "9:16 모바일 스마트 전단지 1페이지",
      "AI 무료 응대 월 2,000건 + 내장 즉답 엔진",
      "Q&A 30개 · 상품 20개 · 사진 5장 등록",
      "사장님 전용 관리자 대시보드 실시간 수정",
    ],
  },
  {
    id: "pro",
    name: "고급형",
    target: "주력 추천 · 병원 · 학원 · 식당 · 전문직",
    setupFee: 650000,
    setupFeeNote: "초기 50건 데이터 세팅 포함",
    monthlyFee: 99000,
    monthlyAiQuota: "월 5,000건",
    reservationSync: true,
    reservationText: "실시간 예약 · 구글 캘린더·시트·메일 동시 연동",
    qaLimit: "Q&A 100개",
    productLimit: "상품 100개",
    photoLimit: "사진 20장",
    docLimit: "제안서·가격표 연동",
    pages: "모바일 1~2페이지",
    externalWidget: "홈페이지·블로그 각 +월 4만 원 (선택)",
    isRecommended: true,
    highlights: [
      "초기 50건 AI Q&A·상품 데이터 본사 세팅",
      "실시간 예약 + 구글 캘린더·예약 시트·메일 자동화",
      "AI 무료 응대 월 5,000건 · Q&A 100 · 상품 100 · 사진 20장",
      "자사 홈페이지·블로그 AI 상담창 외부 장착 지원(옵션)",
    ],
  },
  {
    id: "premium",
    name: "프리미엄형",
    target: "법인 · 대형 매장 · 프랜차이즈 · 수출 기업",
    setupFee: 1000000,
    setupFeeNote: "월 2회 본사 수정 대행 포함",
    monthlyFee: 190000,
    monthlyAiQuota: "월 10,000건 이상",
    reservationSync: true,
    reservationText: "실시간 예약 · 구글 캘린더·시트·메일 동시 연동",
    qaLimit: "DB 무제한",
    productLimit: "DB 무제한",
    photoLimit: "사진 50장",
    docLimit: "R2 자료 다운로드 최대 20개",
    pages: "다중 페이지 지원",
    externalWidget: "홈페이지·블로그 각 +월 4만 원 (선택)",
    highlights: [
      "AI 무료 응대 월 10,000건 이상 + 월 2회 본사 수정 대행",
      "Q&A · 상품 DB 무제한 + R2 문서 다운로드 최대 20개",
      "매장·상품 사진 최대 50장 + 실시간 예약·캘린더 완비",
      "다국어 수출 바이어 대응 및 멀티 채널 상담창 확장",
    ],
  },
];

export const DISCOUNT_TIERS: DiscountTier[] = [
  {
    months: 1,
    label: "1개월 (일반)",
    discountRate: 0,
    basicSetup: 350000,
    proSetup: 650000,
    premiumSetup: 1000000,
  },
  {
    months: 6,
    label: "6개월 약정",
    discountRate: 5,
    basicSetup: 332500,
    proSetup: 617500,
    premiumSetup: 950000,
  },
  {
    months: 12,
    label: "12개월 약정",
    discountRate: 15,
    badge: "인기",
    basicSetup: 297500,
    proSetup: 552500,
    premiumSetup: 850000,
  },
  {
    months: 18,
    label: "18개월 약정",
    discountRate: 30,
    basicSetup: 245000,
    proSetup: 455000,
    premiumSetup: 700000,
  },
  {
    months: 24,
    label: "24개월 약정",
    discountRate: 50,
    badge: "최대 50% 반값",
    basicSetup: 175000,
    proSetup: 325000,
    premiumSetup: 500000,
  },
];

export const EXTERNAL_ADDONS = [
  {
    category: "외부 채널 장착 (고급·프리미엄)",
    items: [
      { name: "자사 홈페이지 AI 상담창 연동", price: "+월 40,000원", note: "방문자가 홈페이지에서 바로 AI 상담·예약" },
      { name: "자사 블로그 AI 상담창 연동", price: "+월 40,000원", note: "네이버 블로그 등 콘텐츠 유입 고객 즉시 전환" },
      { name: "간편 무료 설치 지원 (직접 장착)", price: "초기 설치비 0원", note: "링크 전달 및 1줄 설치 가이드 무상 제공" },
      { name: "블로그·웹 본사 설치 대행 지원", price: "1회 50,000원", note: "본사 기술팀이 원격·직접 장착 대행" },
    ],
  },
  {
    category: "맞춤형 편의 지원 (선택 실비)",
    items: [
      { name: "기존 자료 AI 일괄 등록 지원", price: "1회 30,000원", note: "보유 중인 가격표·FAQ·문서를 AI 지식으로 정리 등록" },
      { name: "모바일 9:16 규격 변환 제작", price: "1회 50,000원", note: "기존 가로형/인쇄용 자료를 모바일 9:16 규격으로 변환" },
    ],
  },
];

export const PREPARATION_CHECKLIST_6 = [
  {
    num: "01",
    title: "매장 기본정보",
    desc: "상호명, 대표 연락처, 영업시간·휴무일, 매장 주소 및 주차 안내",
  },
  {
    num: "02",
    title: "외부 채널 링크",
    desc: "보유 중인 홈페이지, 네이버 블로그, 지도, 인스타그램, 유튜브 주소 (등록 항목만 하단 버튼 자동 생성)",
  },
  {
    num: "03",
    title: "전단지·사진·9:16 가격표",
    desc: "협력업체 디자인 시안, 채팅 노출 사진(기본 5 / 고급 20 / 프리미엄 50장), 9:16 가격표(1~5장)",
  },
  {
    num: "04",
    title: "Q&A·상품·자료",
    desc: "자주 묻는 질문과 상품 정보(기본 30/20 · 고급 100/100 · 프리미엄 무제한 및 PDF 자료 최대 20개)",
  },
  {
    num: "05",
    title: "구글 신규 Gmail 계정",
    desc: "실시간 예약 캘린더 연동 및 만료(5·3·1일 전·당일) 알림 수신용 신규 Gmail (세팅 완료 후 사장님 비밀번호 직접 변경)",
  },
  {
    num: "06",
    title: "외부 장착 준비 (선택)",
    desc: "고급형·프리미엄형에서 홈페이지·블로그 AI 상담창 추가 장착 희망 시 채널당 +월 4만 원 (직접 장착 0원 / 대행 1회 5만 원)",
  },
];

export const ONBOARDING_PROCESS_5 = [
  {
    step: "STEP 01",
    title: "상담 · 무료체험",
    desc: "업종·규모 진단 후 계약 전 최대 10일 무료체험으로 실제 전단지와 AI 흐름 확인",
  },
  {
    step: "STEP 02",
    title: "준비자료 접수",
    desc: "매장 기본정보, 외부 링크, Q&A, 사진, 신규 Gmail 등 6가지 준비자료 간편 전달",
  },
  {
    step: "STEP 03",
    title: "9:16 시안 디자인",
    desc: "전문 디자인 협력업체가 모바일 풀스크린(9:16) 전단지 및 가격표 시안 최적화",
  },
  {
    step: "STEP 04",
    title: "AI · 캘린더 연동",
    desc: "1업체코드=1전단지 독립 구축, AI 지식 학습, 구글 캘린더·예약 시트·알림 연동",
  },
  {
    step: "STEP 05",
    title: "검수 · 링크 오픈",
    desc: "접수 후 24~48시간 이내 신속 오픈, 전용 QR·링크·사장님 관리자 PIN 전달",
  },
];

export const PARTNER_ROLES = [
  {
    role: "영업 파트너",
    badge: "가맹점 유치 · 현장 시연",
    desc: "지역 소상공인·병원·학원·기업 대상 가맹점 유치, 조회전용(PIN 0000) 현장 시연, 파트너 포털 원클릭 개설 접수 및 투명한 구축·월간 누적 정산",
    points: [
      "파트너 전용 포털 및 정산 시뮬레이터 제공",
      "고객 장기 약정 할인 시에도 파트너 구축 지급액 100% 보호",
      "최대 10일 무료체험 제안으로 높은 현장 성사율",
    ],
  },
  {
    role: "디자인 협력업체",
    badge: "9:16 전단지 · 가격표 디자인",
    desc: "가맹점 업종 특성에 맞는 모바일 9:16 스마트 전단지 메인 시안 및 가격표·안내표 시각 디자인 전담 제작 협업",
    points: [
      "기존 인쇄·간판·광고 디자인 업체의 디지털 확장 모델",
      "고정 디자인 단가 협업 및 9:16 규격 표준 가이드 지원",
      "클라이언트 대상 지속 수익형 AI 서비스 교차 제안 가능",
    ],
  },
  {
    role: "본사 (지속가능경영연구원)",
    badge: "AI 엔진 · 예약 연동 · 정산 총괄",
    desc: "특허출원·저작권 등록 AI 엔진 운영, 1코드 1전단지 호스팅, 구글 캘린더·R2 인프라 관리, 가맹점 기술 지원 및 파트너 정산 전담",
    points: [
      "특허출원 제10-2026-0217244호 · 저작권 등록 제C-2026-017543호",
      "Cloudflare R2·구글 워크스페이스 기반 안정적 24시간 무중단 운영",
      "파트너·협력업체 교육 자료 및 공식 제안서 상시 업데이트",
    ],
  },
  {
    role: "협회 · 상가 공동 협력",
    badge: "단체 도입 · 상권 활성화",
    desc: "소상공인 협회, 프랜차이즈 본부, 전통시장·상가 번영회, 지역 단체 회원사 대상 일괄 디지털 전환 및 공동 제휴 프로모션 운영",
    points: [
      "회원사 다국어 스마트 전단지 일괄 보급 및 교육 세미나",
      "상권·협회 전용 공동 브랜딩 및 단체 도입 혜택 협의",
      "외국인 관광객·지역 고객 대상 스마트 상권 안내 구축",
    ],
  },
];

export const INDUSTRY_SELECT_OPTIONS = [
  "소상공인 · 식당 · 카페",
  "학원 · 교육기관",
  "병·의원 (메디컬)",
  "변호사 · 법무사 · 회계사 · 컨설팅",
  "내수 · 수출 · 무역 기업",
  "부동산 · 인테리어 · 숙박업",
  "협회 · 프랜차이즈 · 파트너 제휴",
  "기타 업종",
];
