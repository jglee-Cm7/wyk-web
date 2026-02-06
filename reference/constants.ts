import {
  FrameworkItem,
  StatItem,
  RiskItem,
  TossFitItem,
  CampaignDetail,
  PerformanceRecord,
} from "./types";

export const HERO_COPY = {
  title: "CSR를 '캠페인'이 아니라\n'지속 가능한 구조'로 설계하는 사람",
  subtitle:
    "사회문제를 감정이 아닌 구조로 해결해 온\nProject Manager 우영경입니다.",
};

export const FRAMEWORK_DATA: FrameworkItem[] = [
  {
    category: "사례 중심 (Case)",
    purpose: "공감 유입",
    kpi: "유지율 (Retention)",
    strategy: "시즌별 운영 및 스토리텔링 최적화",
  },
  {
    category: "사업 중심 (Business)",
    purpose: "장기 후원",
    kpi: "운영 안정성",
    strategy: "상시 운영 및 서비스 매력도 강조",
  },
  {
    category: "굿즈 중심 (Goods)",
    purpose: "신규 유입",
    kpi: "클릭률 (CTR) / 구매전환",
    strategy: "브랜드 콜라보 & 재참여 구조 설계",
  },
];

export const CAMPAIGN_DETAILS: Record<string, CampaignDetail[]> = {
  "사례 중심 (Case)": [
    {
      title: "느리게 걷는 길 (다훈이)",
      type: "Case",
      description: "실제 아동 사례에 이입하여 공감을 유도하는 스토리텔링.",
      tags: ["유지율 87.8%", "조손가정 지원"],
    },
    {
      title: "할머니 엄마",
      type: "Case",
      description: "빈곤 포르노를 배제하고 가족의 유대감에 집중한 톤앤매너.",
      tags: ["가족돌봄", "고액 모금 달성"],
    },
  ],
  "사업 중심 (Business)": [
    {
      title: "슬기로운 후원생활",
      type: "Business",
      description:
        "보호대상, 자립준비청년 지원 사업을 하나의 '서비스'처럼 브랜딩.",
      tags: ["유지율 94.6%", "정기결제 구조화"],
    },
    {
      title: "어린이 식당",
      type: "Business",
      description: "취약계층 식사지원을 매력적인 복지 서비스로 재정의.",
      tags: ["유입 전환율 우수", "돌봄 지원"],
    },
  ],
  "굿즈 중심 (Goods)": [
    {
      title: "해피니스 링 & 찬스팔찌",
      type: "Goods",
      description:
        "제이에스티나 등 브랜드 제휴를 통해 '보상 획득' 목적의 2030 유입 유도.",
      tags: ["해외아동지원", "신규 유입 확대"],
    },
    {
      title: "썹포트유 (Support You)",
      type: "Goods",
      description:
        "써브웨이(Subway) 제휴를 통해 취약계층 아동 식사지원을 굿즈 캠페인으로 브랜딩.",
      tags: ["식사지원", "브랜드 콜라보"],
    },
  ],
};

// Data from PDF Page 6
export const CAMPAIGN_RECORDS: PerformanceRecord[] = [
  {
    title: "슬기로운 후원생활",
    category: "보호대상·자립준비",
    amount: "256,357,618",
    date: "25.06.20 오픈",
    highlight: true,
  },
  {
    title: "해피니스 링",
    category: "해외아동지원",
    amount: "249,939,838",
    date: "23.09.01 오픈",
    highlight: true,
  },
  {
    title: "인재양성 '깡통'",
    category: "인재양성지원",
    amount: "223,100,240",
    date: "25.11.21 오픈",
    highlight: true,
  },
  {
    title: "Always (올웨이즈)",
    category: "국내아동지원",
    amount: "157,364,322",
    date: "24.08.01 오픈",
  },
  {
    title: "조손가정 '다훈'",
    category: "조손가정지원",
    amount: "141,101,749",
    date: "24.12.05 오픈",
  },
  {
    title: "썹포트유",
    category: "식사지원 (써브웨이)",
    amount: "98,435,871",
    date: "25.07.11 오픈",
  },
  {
    title: "찬스팔찌 3",
    category: "국내아동지원",
    amount: "85,789,595",
    date: "25.04.18 오픈",
  },
  {
    title: "어린이식당",
    category: "식사·돌봄지원",
    amount: "83,081,504",
    date: "25.09.08 오픈",
  },
];

export const PERFORMANCE_STATS: StatItem[] = [
  {
    label: "누적 관리 모금액",
    value: "195억 원+",
    description: "2025년 예상 포함 총 모금 규모",
  },
  {
    label: "신규 정기 후원",
    value: "169,068건",
    description: "초록우산 재직 기간 캠페인 성과",
  },
  {
    label: "CPA 효율 개선",
    value: "30% 절감",
    description: "퍼포먼스 마케팅 구조화를 통한 비용 절감",
  },
];

export const RISK_DATA: RiskItem[] = [
  {
    title: "아동 보호 (Child Protection)",
    description:
      "빈곤 포르노 소비 방지를 위한 엄격한 콘텐츠 가이드라인 수립 및 초상권 보호 절차 의무화",
    iconName: "Shield",
  },
  {
    title: "메시지 윤리 (Ethics)",
    description:
      "수혜자의 존엄성을 해치지 않는 톤앤매너 설계. '불쌍함'이 아닌 '변화의 가능성' 강조",
    iconName: "MessageCircle",
  },
  {
    title: "정책 및 보안 (Compliance)",
    description:
      "기부금품법 준수 및 개인정보 보호 이슈에 대한 선제적 리스크 모니터링 및 대응 매뉴얼화",
    iconName: "FileCheck",
  },
  {
    title: "대외 대응 (Crisis Mgmt)",
    description:
      "민감 이슈 발생 시 CEO 보고 체계 정립 및 대외 커뮤니케이션 프로토콜 실행 경험",
    iconName: "Siren",
  },
];

export const TOSS_FIT_DATA: TossFitItem[] = [
  {
    problem: "금융 소외 계층",
    solution: "정보 접근성(IA) 재설계 문제로 정의",
  },
  {
    problem: "디지털 취약 계층",
    solution: "직관적 UX를 통한 장벽 제거",
  },
  {
    problem: "금융 사기 피해",
    solution: "사전 예방을 위한 구조적 Safety Net 설계",
  },
];
